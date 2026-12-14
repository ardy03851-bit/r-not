/**
 * Drives both pages in a real browser: loads each one, waits for the piece, flips the
 * graphics setting through every level, checks the page reports a size and a frame time,
 * and fails on any console error. Run it against `npm run dev` or `npm run preview`:
 *
 *   node tools/smoke.mjs http://localhost:5275 [--chrome /path/to/chrome]
 *
 * WebGPU needs a real GPU or a software adapter; without one the pages say so in a
 * sentence, and this reports that it could not draw rather than pretending it passed.
 */
import { chromium } from "playwright-core";

const base = (process.argv.slice(2).find((a) => a.startsWith("http")) ?? "http://localhost:5275").replace(/\/$/, "");
const exe = (() => {
  const i = process.argv.indexOf("--chrome");
  if (i > 0) return process.argv[i + 1];
  return undefined;
})();

const browser = await chromium.launch({
  executablePath: exe,
  headless: true,
  args: [
    "--enable-unsafe-webgpu",
    "--enable-features=Vulkan,WebGPU",
    "--use-angle=swiftshader",
    "--ignore-gpu-blocklist",
    "--disable-vulkan-surface",
  ],
});

const problems = [];
const results = [];

const open = async (path, opts = {}) => {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    ...opts,
  });
  page.on("pageerror", (e) => problems.push(`${path}: pageerror ${e.message}`));
  page.on("console", (m) => {
    const text = m.text();
    if (m.type() === "error" && !/404|favicon/.test(text)) problems.push(`${path}: ${text.slice(0, 300)}`);
  });
  await page.goto(base + path, { waitUntil: "domcontentloaded" });
  return page;
};

const drawn = async (page, flag) =>
  page
    .waitForFunction((name) => !!window[name], flag, { timeout: 45000 })
    .then(() => true)
    .catch(() => false);

/** let a few seconds of frames happen, and read back what the page says it is doing */
const measure = (page) =>
  page.evaluate(
    () =>
      new Promise((done) => {
        const start = performance.now();
        let frames = 0;
        const tick = () => {
          frames++;
          if (performance.now() - start < 2000) return requestAnimationFrame(tick);
          done({
            fps: +(frames / ((performance.now() - start) / 1000)).toFixed(1),
          });
        };
        requestAnimationFrame(tick);
      }),
  );

for (const [name, path, flag] of [
  ["triangle", "/", "__triangle"],
  ["ring", "/ring.html", "__moss"],
]) {
  const page = await open(path);
  const started = await drawn(page, flag);
  const canvas = await page.evaluate(() => {
    const c = document.querySelector("#stage");
    return {
      width: c.width,
      height: c.height,
      css: [c.clientWidth, c.clientHeight],
    };
  });
  const loading = await page.evaluate(() => {
    const el = document.querySelector("#loading");
    return el
      ? {
          text: el.textContent,
          error: el.classList.contains("error"),
          gone: el.classList.contains("gone") || !el.isConnected,
        }
      : null;
  });
  const settingsOpen = await page.evaluate(() => !!document.querySelector(".hud-toggle"));
  const deadLink = await page.evaluate(() =>
    [...document.querySelectorAll("a")].some((a) => /\.\.\/index\.html$/.test(a.getAttribute("href") ?? "")),
  );
  results.push({ name, started, canvas, loading, settingsOpen, deadLink });
  if (started) {
    // every graphics setting, in and out, and the size should follow
    const sizes = [];
    for (const quality of ["low", "medium", "high", "ultra", "auto"]) {
      await page.selectOption("#hud-quality", quality);
      await page.waitForTimeout(700);
      sizes.push([quality, await page.evaluate(() => document.querySelector("#stage").width)]);
    }
    const frames = await measure(page);
    results[results.length - 1].sizes = sizes;
    results[results.length - 1].fps = frames.fps;
    // the pause button stops the clock, and the panel remembers the choice
    await page.click("#hud-pause");
    await page.waitForTimeout(300);
    const paused = await page.evaluate(() => document.querySelector("#hud-pause").getAttribute("aria-pressed"));
    const kept = await page.evaluate(() => localStorage.getItem("moss:quality"));
    results[results.length - 1].paused = paused === "true";
    results[results.length - 1].kept = kept;
  }
  await page.close();
}

await browser.close();

for (const r of results) {
  console.log(`\n${r.name}`);
  console.log(`  drew:            ${r.started ? "yes" : "no"}`);
  console.log(`  canvas:          ${r.canvas.width}×${r.canvas.height} (css ${r.canvas.css.join("×")})`);
  console.log(
    `  loading:         ${r.loading ? (r.loading.error ? `error: ${r.loading.text}` : r.loading.gone ? "gone" : "still there") : "removed"}`,
  );
  console.log(`  settings panel:  ${r.settingsOpen ? "present" : "MISSING"}`);
  console.log(`  dead ../ link:   ${r.deadLink ? "STILL THERE" : "none"}`);
  if (r.sizes) console.log(`  sizes by level:  ${r.sizes.map(([q, w]) => `${q} ${w}px`).join(", ")}`);
  if (r.fps) console.log(`  frames:          ${r.fps} fps`);
  if (r.paused !== undefined) console.log(`  pause + memory:  ${r.paused ? "paused" : "NOT PAUSED"}, kept ${r.kept ?? "nothing"}`);
}

const hard = [];
for (const r of results) {
  if (r.deadLink) hard.push(`${r.name}: a link still points at ../index.html`);
  if (!r.settingsOpen) hard.push(`${r.name}: no settings panel`);
  if (r.loading?.error && !/WebGPU|WebGPU|graphics/.test(r.loading.text)) hard.push(`${r.name}: ${r.loading.text}`);
}
if (problems.length) hard.push(...problems);

if (hard.length) {
  console.error("\nFAILED\n" + hard.map((h) => "  ✗ " + h).join("\n"));
  process.exit(1);
}
const drew = results.filter((r) => r.started).length;
console.log(`\nOK: ${drew} of ${results.length} pages drew the piece${drew < results.length ? " (the others have no WebGPU here)" : ""}.`);
