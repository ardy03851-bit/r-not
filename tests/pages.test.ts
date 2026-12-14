/**
 * The pages are the contract: a link that points at nothing, or an entry point that moved,
 * is a broken site however good the shaders are. These run without a browser.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "..");
const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
const pages = ["index.html", "ring.html"];

describe("the pages", () => {
  it.each(pages)("%s loads an entry point that exists", (page) => {
    const html = read(page);
    const scripts = [...html.replace(/\s+/g, " ").matchAll(/<script [^>]*src="([^"]+)"/g)].map((m) => m[1]);
    expect(scripts.length).toBeGreaterThan(0);
    for (const src of scripts) {
      const file = path.join(root, src.replace(/^\.\//, ""));
      expect(fs.existsSync(file), `${page} → ${src}`).toBe(true);
    }
  });

  it.each(pages)("%s points every page-to-page link at a page that exists", (page) => {
    const html = read(page);
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const local = links.filter((href) => !/^(https?:|mailto:|#|\/\/)/.test(href));
    for (const href of local) {
      const target = path.resolve(root, path.dirname(page), href);
      expect(fs.existsSync(target), `${page} → ${href}`).toBe(true);
    }
  });

  it.each(pages)("%s does not reach out of the site into nowhere", (page) => {
    expect(read(page)).not.toMatch(/href="\.\.\//);
  });

  it.each(pages)("%s has a title, a description, and a canvas", (page) => {
    const html = read(page);
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html.replace(/\s+/g, " ")).toMatch(/name="description" content="[^"]+"/);
    // prettier may wrap a long tag, so this asks for the attributes, not a line
    expect(html.replace(/\s+/g, " ")).toMatch(/<canvas id="stage"/);
    expect(html).toMatch(/viewport-fit=cover/);
  });
});

describe("the source tree", () => {
  const walk = (dir: string, out: string[] = []) => {
    for (const entry of fs.readdirSync(path.join(root, dir), {
      withFileTypes: true,
    })) {
      const rel = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(rel, out);
      else out.push(rel);
    }
    return out;
  };

  it("keeps shaders in one place, with the names the pages use", () => {
    const used = new Set<string>();
    for (const file of walk("src").filter((f) => f.endsWith(".ts"))) {
      const text = read(file);
      for (const match of text.matchAll(/(?:[\w-]+\/)*([\w-]+\.wgsl)\?raw/g)) used.add(match[1]);
    }
    // one per file the two pages import; twelve today, and this fails if one goes missing
    expect(used.size).toBeGreaterThanOrEqual(8);
    for (const name of used) {
      // shared shaders sit in src/wgsl, the triangle's own in src/wgsl/triangle
      const found = walk("src").some((f) => f.includes(`/wgsl/`) && f.endsWith(`/${name}`));
      expect(found, `${name} is imported but not in src/wgsl`).toBe(true);
    }
  });

  it("has no build output with hashed names at the root any more", () => {
    const rootFiles = fs.readdirSync(root);
    const hashed = rootFiles.filter((f) => /^[a-z]+-[\w-]{8}\.js$/i.test(f));
    expect(hashed).toEqual([]);
  });

  it("does not import a relative module that isn't there", () => {
    const missing: string[] = [];
    for (const file of walk("src")) {
      if (!/\.ts$/.test(file)) continue;
      const text = read(file);
      for (const match of text.matchAll(/from "(\.[^"]+)"/g)) {
        const spec = match[1].replace(/\?raw$/, "");
        const base = path.resolve(root, path.dirname(file), spec);
        const candidates = [base, `${base}.ts`, `${base}.wgsl`, path.join(base, "index.ts")];
        if (!candidates.some((c) => fs.existsSync(c))) missing.push(`${file} → ${match[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
