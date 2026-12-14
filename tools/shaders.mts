/**
 * Every shader module the two pages build, parsed and validated by naga — the compiler family
 * the browsers use — so a typo in a switch, or a binding that moved, is caught before a device
 * ever sees it. Run with `npm run test:shaders`.
 *
 * The lists below mirror `buildPipelines` in `src/triangle/piece.ts` and `src/ring/piece.ts`:
 * a module is everything a page joins with newlines before the shader's own file, in the same
 * order, with the same constants. If a module list changes there, change it here too — the
 * two lists are the contract between the pages and the shaders.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseWgsl, validate, type Module } from "naga-wasm";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
/** a shader file by `dir/name.wgsl`, or a line of WGSL the pages add themselves */
const read = (name: string) =>
  name.includes("/") && !name.includes(";") ? fs.readFile(path.join(root, "src", name), "utf8") : Promise.resolve(name);

/** the vertex shader every full-screen pass shares; it lives in a TS template literal */
const screenVertex = await read("shared/gpu.ts").then((text) => {
  const match = text.match(/screenVertex = \/\* wgsl \*\/ `([\s\S]*?)`;/);
  if (!match) throw new Error("screenVertex not found in src/shared/gpu.ts");
  return match[1];
});

type Case = { page: "triangle" | "ring"; pipeline: string; parts: string[] };

const constants = (values: Record<string, string | boolean | number>) =>
  Object.entries(values).map(([key, value]) => `const ${key} = ${value};`);

const triangleMoss = (leaf: number, crown: number) => [
  "wgsl/common.wgsl",
  "wgsl/shoots.wgsl",
  ...constants({
    LEAF: leaf,
    CROWN: crown,
    LOCAL_DEPTH: "true",
    VARY: 0.7,
    SHRINK: 0.3,
  }),
];
const triangleStone = ["wgsl/common.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/scene.wgsl", "wgsl/triangle/stone.wgsl"];

const triangle = (shade: boolean, blur: boolean): Case[] => [
  {
    page: "triangle",
    pipeline: "block (the bake)",
    parts: ["wgsl/common.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/block.wgsl"],
  },
  { page: "triangle", pipeline: "stone", parts: triangleStone },
  {
    page: "triangle",
    pipeline: "moss",
    parts: [...triangleMoss(4.8, 4.0), "wgsl/moss.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "moss (ball strands)",
    parts: [...triangleMoss(2.7, 13), "wgsl/moss.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "plan",
    parts: ["wgsl/common.wgsl", "wgsl/shoots.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/scene.wgsl", "wgsl/triangle/plan.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "cull",
    parts: ["wgsl/common.wgsl", "wgsl/shoots.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/scene.wgsl", "wgsl/triangle/cull.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "ball",
    parts: ["wgsl/common.wgsl", "wgsl/shoots.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/scene.wgsl", "wgsl/triangle/ball.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "surface",
    parts: ["wgsl/common.wgsl", "wgsl/triangle/path.wgsl", "wgsl/triangle/scene.wgsl", "wgsl/triangle/surface.wgsl"],
  },
  {
    page: "triangle",
    pipeline: "shade",
    parts: [
      "wgsl/common.wgsl",
      ...constants({ SHADE: 3.0, BLADES: shade }),
      screenVertex,
      "@group(0) @binding(2) var layers: texture_2d<f32>;\nfn layerAt(at: vec2i) -> f32 { return textureLoad(layers, at, 0).r; }",
      "wgsl/shade.wgsl",
    ],
  },
  {
    page: "triangle",
    pipeline: "post",
    parts: ["wgsl/common.wgsl", screenVertex, ...constants({ DOF: blur }), "wgsl/post.wgsl"],
  },
];

const ring = (shade: boolean, blur: boolean): Case[] => [
  {
    page: "ring",
    pipeline: "distance",
    parts: ["wgsl/common.wgsl", "wgsl/forms.wgsl", "wgsl/bake.wgsl"],
  },
  {
    page: "ring",
    pipeline: "damp",
    parts: ["wgsl/common.wgsl", "wgsl/forms.wgsl", "wgsl/damp.wgsl"],
  },
  {
    page: "ring",
    pipeline: "stone",
    parts: ["wgsl/common.wgsl", "wgsl/stone.wgsl"],
  },
  {
    page: "ring",
    pipeline: "moss",
    parts: [
      "wgsl/common.wgsl",
      "wgsl/shoots.wgsl",
      ...constants({
        LEAF: 1.0,
        CROWN: 2.6,
        LOCAL_DEPTH: "false",
        VARY: 1.0,
        SHRINK: 0.0,
      }),
      "wgsl/moss.wgsl",
    ],
  },
  {
    page: "ring",
    pipeline: "plan",
    parts: ["wgsl/common.wgsl", "wgsl/shoots.wgsl", "wgsl/plan.wgsl"],
  },
  {
    page: "ring",
    pipeline: "cull",
    parts: ["wgsl/common.wgsl", "wgsl/shoots.wgsl", "wgsl/cull.wgsl"],
  },
  {
    page: "ring",
    pipeline: "grow",
    parts: ["wgsl/common.wgsl", "wgsl/grow.wgsl"],
  },
  {
    page: "ring",
    pipeline: "shade",
    parts: [
      "wgsl/common.wgsl",
      ...constants({ SHADE: 1.0, BLADES: shade }),
      screenVertex,
      "fn layerAt(at: vec2i) -> f32 { return 0.0; }",
      "wgsl/shade.wgsl",
    ],
  },
  {
    page: "ring",
    pipeline: "post",
    parts: ["wgsl/common.wgsl", screenVertex, ...constants({ DOF: blur }), "wgsl/post.wgsl"],
  },
];

const cases = [
  ...triangle(true, true), // every pixel, as on a desktop
  ...triangle(false, false), // the low setting: the shade pass gone, the lens sharp
  ...ring(true, true),
  ...ring(false, false),
];

let checked = 0;
const failures: string[] = [];
for (const test of cases) {
  const source = (await Promise.all(test.parts.map(read))).join("\n");
  let module: Module | undefined;
  try {
    module = parseWgsl(source);
    const info = validate(module);
    info.free?.();
    checked++;
  } catch (error) {
    const message = String((error as Error)?.message ?? error);
    failures.push(`  ✗ ${test.page} · ${test.pipeline}\n      ${message.split("\n").slice(0, 8).join("\n      ")}`);
  } finally {
    module?.free?.();
  }
}

if (failures.length) {
  console.error(`${failures.length} of ${cases.length} shader modules failed:\n\n${failures.join("\n\n")}`);
  process.exit(1);
}
console.log(`all ${checked} shader modules parse and validate (naga ${(await import("naga-wasm")).nagaVersion})`);
