/**
 * Boot both pages in Node against Dawn's null backend — no window, no GPU, but the real WebGPU
 * implementation, which compiles every shader and validates every buffer, bind group and pipeline the
 * app asks for. `npm run test:headless`. It found three things the type checker and the shader tests
 * could not: a bare `location` global, a bare `addEventListener` global, and a bake that came back
 * empty being drawn anyway instead of being reported.
 *
 * What it cannot do: the null backend never runs a compute pass, so the baked distance field the app
 * reads back is all zeros and the app's own guard stops there — "the stones came out empty". That is
 * the correct behaviour on a machine, and here it is the expected ending, so the pass rule is: reach a
 * picture, or reach that one sentence, with nothing else in the console. Anything else — a shader that
 * will not compile, a lost device, a thrown TypeError — fails the run.
 *
 * A real browser is still needed for what the pixels look like: `npm run test:browser`.
 */

import { build } from "esbuild";
import fs from "node:fs/promises";
import path from "node:path";
import { Window } from "happy-dom";

const root = path.join(import.meta.dirname, "..");
const frames = Number(process.env.FRAMES ?? 3);
const quality = process.env.QUALITY ?? "low";
const patience = Number(process.env.WAIT ?? 20);

/** the ending this harness will accept without a complaint, and why */
const EXPECTED = /came out empty/;

const pages = [
  { name: "triangle", html: "index.html", entry: "src/triangle/main.ts" },
  { name: "ring", html: "ring.html", entry: "src/ring/main.ts" },
];

/** bundle a page the way vite would, with ?raw for the shaders and no css */
const bundle = async (entry: string) => {
  const result = await build({
    entryPoints: [path.join(root, entry)],
    bundle: true,
    write: false,
    format: "esm",
    platform: "browser",
    target: "es2022",
    logLevel: "silent",
    loader: { ".css": "empty" },
    plugins: [
      {
        name: "wgsl",
        setup(plugin) {
          plugin.onResolve({ filter: /\?raw$/ }, (args) => ({
            path: path.resolve(path.dirname(path.join(root, entry)), args.path),
            namespace: "raw",
          }));
          plugin.onLoad({ filter: /.*/, namespace: "raw" }, async (args) => ({
            contents: await fs.readFile(args.path.replace(/\?raw$/, ""), "utf8"),
            loader: "text",
          }));
        },
      },
    ],
  });
  return result.outputFiles[0].text;
};

const { create, globals: webgpu } = await import("webgpu");
const gpu = create(["backend=null"]);
const natives = webgpu as Record<string, unknown>;

let problems = 0;

for (const page of pages) {
  // an adapter is good for one device, so each page asks for its own
  const real = (await gpu.requestAdapter()) as unknown as Record<string, unknown> & GPUAdapter;
  if (!real) {
    console.log(`- ${page.name}: no Dawn adapter, the boot was skipped`);
    continue;
  }

  const html = await fs.readFile(path.join(root, page.html), "utf8");
  const window = new Window({ url: `https://example.test/${page.html}?quality=${quality}` });
  const { document } = window;
  document.body.innerHTML = html
    .replace(/[\s\S]*?<body[^>]*>/i, "")
    .replace(/<\/body>[\s\S]*/i, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "");

  const errors: string[] = [];
  const note = (...parts: unknown[]) => {
    const line = parts
      .map((part) => {
        const value = part as { message?: string; name?: string; stack?: string };
        if (value && typeof value === "object" && "name" in value && "message" in value) {
          return `${value.message || value.name} @ ${value.stack?.split("\n")[1]?.trim() ?? "?"}`;
        }
        return String(part);
      })
      .join(" ");
    if (/\[vite\]|Download the React/.test(line)) return;
    errors.push(line.split("\n")[0].slice(0, 220));
  };
  // a page that gives up quietly is worse than one that says so: every console.error counts
  const native = { error: console.error, warn: console.warn };
  console.error = (...parts: unknown[]) => note(...parts);
  console.warn = (...parts: unknown[]) => note(...parts);

  let queued = 0;
  let pumped = 0;
  let made = 0;

  // a stand-in for the canvas context: configure() remembers the device, and the swap chain is one
  // texture that never changes, which is all the app asks of it
  const context: Record<string, any> = {
    canvas: { width: 1180, height: 820 },
    configure(config: { device: any; format: GPUTextureFormat }) {
      made++;
      const size = [context.canvas.width || 1, context.canvas.height || 1];
      const swap = config.device.createTexture({
        size,
        format: config.format,
        // RENDER_ATTACHMENT, which node-webgpu keeps among its own constants
        usage: Number((webgpu as any).GPUTextureUsage?.RENDER_ATTACHMENT ?? 16),
      });
      context.getCurrentTexture = () => swap;
    },
    getCurrentTexture() {
      throw new Error("configure the context first");
    },
  };

  Object.assign(window, natives);
  (window.HTMLCanvasElement.prototype as any).getContext = function (this: any, type: string) {
    if (type !== "webgpu") return null;
    context.canvas = this;
    return context;
  };
  // the null backend has smaller limits than a page adapter: ask for what it can actually give
  const adapter = {
    ...real,
    async requestDevice(options: { requiredLimits?: Record<string, number> } = {}) {
      const have = real.limits as unknown as Record<string, unknown>;
      const required = { ...(options.requiredLimits ?? {}) };
      for (const key of Object.keys(required)) {
        const limit = Number(have[key] ?? required[key]);
        if (Number(required[key]) > limit) required[key] = limit;
      }
      return (real as any).requestDevice({ ...options, requiredLimits: required });
    },
  };
  Object.defineProperty(window, "navigator", {
    value: {
      ...window.navigator,
      userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      gpu: { requestAdapter: async () => adapter, getPreferredCanvasFormat: () => "bgra8unorm" },
      clipboard: { writeText: () => Promise.resolve() },
      maxTouchPoints: 0,
    },
    configurable: true,
  });

  const waiters: FrameRequestCallback[] = [];
  (window as any).requestAnimationFrame = (callback: FrameRequestCallback) => {
    waiters.push(callback);
    queued++;
    return waiters.length;
  };
  (window as any).cancelAnimationFrame = () => {
    waiters.length = 0;
  };

  const saved = new Map<string, PropertyDescriptor | undefined>();
  const set = (key: string, value: unknown) => {
    if (!saved.has(key)) saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  };
  for (const [key, value] of Object.entries(natives)) set(key, value);
  const shared: Record<string, unknown> = {
    window,
    document: window.document,
    navigator: window.navigator,
    location: window.location,
    localStorage: window.localStorage,
    requestAnimationFrame: (window as any).requestAnimationFrame,
    cancelAnimationFrame: (window as any).cancelAnimationFrame,
    addEventListener: (type: string, listener: any) => (window as any).addEventListener(type, listener),
    removeEventListener: (type: string, listener: any) => (window as any).removeEventListener(type, listener),
    devicePixelRatio: 2,
    innerWidth: 1180,
    innerHeight: 820,
    HTMLElement: window.HTMLElement,
    HTMLCanvasElement: window.HTMLCanvasElement,
    Element: window.Element,
    Node: window.Node,
    Event: window.Event,
    KeyboardEvent: window.KeyboardEvent,
    MouseEvent: window.MouseEvent,
    CustomEvent: window.CustomEvent,
    matchMedia: (query: string) => window.matchMedia(query),
    getComputedStyle: (element: any) => (window as any).getComputedStyle(element),
    ResizeObserver: class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  };
  for (const [key, value] of Object.entries(shared)) set(key, value);

  const thrown = (error: unknown) => note("threw", error);
  process.on("uncaughtException", thrown);
  process.on("unhandledRejection", thrown);

  try {
    const file = path.join(root, "tools", `.boot-${page.name}.mjs`);
    await fs.writeFile(file, await bundle(page.entry));
    const before = errors.length;
    await import(`${file}?page=${page.name}`);

    const until = Date.now() + patience * 1000;
    while (Date.now() < until && !queued && !document.querySelector("#loading.error")) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    for (let frame = 0; frame < frames; frame++) {
      const at = performance.now() + (frame + 1) * 16.7;
      for (const callback of waiters.splice(0, waiters.length)) {
        callback(at);
        pumped++;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    const told = document.querySelector("#loading.error")?.textContent?.trim() ?? "";
    // the page logs the sentence it shows, and the gpu handler repeats it; that pair is the point
    const own = errors.slice(before).filter((line) => !told || !line.includes(told.slice(0, 40)));
    const drawing = pumped > 0 && !told;
    const reported = Boolean(told) && EXPECTED.test(told);
    const ok = drawing || reported;
    problems += ok ? own.length : 1 + own.length;

    const state = drawing
      ? `drew ${pumped} frame${pumped === 1 ? "" : "s"}, ${queued} queued, ${made} canvas context${made === 1 ? "" : "s"}`
      : told
        ? (EXPECTED.test(told) ? "said: " : "FAILED with: ") + told.slice(0, 90)
        : `silent after ${patience}s — no frame and no message`;
    console.log(`${ok && !own.length ? "✓" : "✗"} ${page.name}: ${state}`);
    for (const line of own.slice(0, 5)) console.log(`    ${line}`);
    if (own.length > 5) console.log(`    … ${own.length - 5} more`);

    console.error = native.error;
    console.warn = native.warn;
    await fs.unlink(file);
  } catch (error) {
    problems++;
    console.log(`✗ ${page.name}: ${note("boot", error) ?? ""}${errors.length ? "" : ""}`);
    console.log(`    ${errors[errors.length - 1] ?? String((error as Error)?.message ?? error)}`);
  } finally {
    process.off("uncaughtException", thrown);
    process.off("unhandledRejection", thrown);
    for (const [key, descriptor] of saved) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete (globalThis as Record<string, unknown>)[key];
    }
    console.error = native.error;
    console.warn = native.warn;
    window.happyDOM?.close?.();
  }
}

if (problems) {
  console.error(`\n${problems} problem${problems === 1 ? "" : "s"} in the headless boot`);
  process.exit(1);
}
console.log("both pages came up under Dawn");
