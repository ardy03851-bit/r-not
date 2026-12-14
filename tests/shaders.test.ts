// The full-screen passes are where this project broke once: a pass read the screen's coordinates
// with no vertex shader in front of it, so every frame threw. These are the cheap, structural
// checks that keep that from happening again, in addition to `npm run test:shaders`, which reads the
// modules out of the pieces and compiles them with naga and Dawn.

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");
const pieces = ["src/triangle/piece.ts", "src/ring/piece.ts"];

describe("the screen vertex shader", () => {
  const code = read("src/wgsl/screen.wgsl");

  it("is the one definition, and it has the entry point the passes ask for", () => {
    expect(code).toMatch(/@vertex\s*\nfn vs\(/);
    expect(code).toMatch(/uv: vec2f/);
  });

  it("is not duplicated in the TypeScript", () => {
    const ts = [...pieces.map(read), read("src/shared/gpu.ts")].join("\n");
    expect(ts).not.toMatch(/struct Screen/);
    expect(read("src/shared/gpu.ts")).not.toMatch(/screenVertex/);
  });
});

/** which call composes each use of a fragment file: the helper, or hand-built */
const composedBy = (source: string, identifier: string) => {
  const calls: (string | undefined)[] = [];
  for (let at = source.indexOf(identifier); at >= 0; at = source.indexOf(identifier, at + 1)) {
    const line = source.slice(source.lastIndexOf("\n", at) + 1, at).trim();
    if (line.startsWith("import")) continue;
    const openers = [...source.slice(Math.max(0, at - 500), at).matchAll(/\b(module|full)\s*\(/g)];
    calls.push(openers.length ? openers[openers.length - 1][1] : undefined);
  }
  return calls;
};

describe.each(pieces)("%s", (path) => {
  const source = read(path);

  it("builds a full-screen pass through one helper that carries the vertex shader", () => {
    expect(source).toMatch(/import screenCode from "\.\.\/wgsl\/screen\.wgsl\?raw"/);
    const helper = source.match(/const full = \(\.\.\.\w+: string\[\]\) =>[^;]+;/);
    expect(helper, "the pieces need a full() helper to build screen passes").toBeTruthy();
    // the helper must put the shared vertex shader in front of whatever fragment code it is given
    expect(helper![0]).toMatch(/\[\s*commonCode,\s*screenCode,\s*\.\.\.\w+\]/);
  });

  it("assembles the picture passes with that helper, never by hand", () => {
    for (const shader of ["shadeCode", "postCode"]) {
      const calls = composedBy(source, shader);
      expect(calls.length, `${shader} is used in a pass`).toBeGreaterThan(0);
      for (const call of calls) {
        expect(call, `${shader} must reach the picture through full(), not module()`).toBe("full");
      }
    }
  });

  it("hands no pass a fragment shader that is on its own", () => {
    // a fragment file with no vertex shader beside it is the bug; both pages read screen coordinates
    for (const shader of ["shade", "post"]) {
      const code = read(`src/wgsl/${shader}.wgsl`);
      expect(code).toMatch(/@fragment\s*\nfn fs\(/);
      expect(code).not.toMatch(/fn vs\(/);
      // the fragment entry wants the struct the shared vertex shader returns: that is the link
      expect(code).toMatch(/fn fs\(\s*\w+:\s*Screen\s*\)/);
    }
  });
});

describe("the shader tool", () => {
  it("reads the modules out of the pieces instead of keeping its own list", () => {
    const tool = read("tools/shaders.mts");
    // a transcribed list is what let the old tool pass while the app was broken
    expect(tool).not.toMatch(/["']wgsl\/(shade|post|moss|screen)\.wgsl["']/);
    expect(tool).toMatch(/assemble/);
    expect(tool).toMatch(/entryPoint/);
  });
});
