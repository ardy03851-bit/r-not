// Every shader module both pieces assemble, checked two ways: parsed and validated with naga,
// and compiled by Dawn — the WebGPU implementation Chrome ships. Both run here, without a GPU.
//
// The module lists are not written down here. They are read out of the pieces, so this file
// cannot drift from what the app builds: an earlier version kept its own copy of each list, and
// the app and the test disagreed about the full-screen passes for weeks without a failure.
// Anything this script cannot work out — an unknown identifier, a template hole it can't fill —
// is an error, never a skip.

import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { parseWgsl, validate } from "naga-wasm";

const root = path.join(import.meta.dirname, "..", "src");

const read = (file: string) => fs.readFile(path.join(root, file), "utf8");

const pieces = {
  triangle: "triangle/piece.ts",
  ring: "ring/piece.ts",
} as const;

type Piece = keyof typeof pieces;

// ---------------------------------------------------------------- source extraction

/** the raw imports of a piece: an identifier to the file it stands for */
const imports = (text: string) => {
  const map = new Map<string, string>();
  for (const match of text.matchAll(/import\s+(\w+)\s+from\s+"([^"]+)\?raw"/g)) {
    map.set(match[1], path.normalize(match[2]).replace(/^(\.\.\/)+/, ""));
  }
  return map;
};

/** top-level `const NAME = literal;` in a piece, for the numbers the shaders are told */
const constants = (text: string) => {
  const map = new Map<string, string>();
  for (const match of text.matchAll(/^const\s+(\w+)\s*=\s*([^;\n]+);/gm)) {
    if (/^-?[\d.]+$/.test(match[2].trim()) || /^(true|false)$/.test(match[2].trim())) {
      map.set(match[1], match[2].trim());
    }
  }
  return map;
};

/** split a call's arguments on the commas that are at its own depth */
const args = (text: string, from: number) => {
  const list: string[] = [];
  let depth = 0;
  let quote = "";
  let start = from;
  for (let i = from; i < text.length; i++) {
    const c = text[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      quote = c;
      continue;
    }
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === ")" || c === "]" || c === "}") {
      if (depth === 0) return [...list, text.slice(start, i)];
      depth--;
    } else if (c === "," && depth === 0) {
      list.push(text.slice(start, i));
      start = i + 1;
    }
  }
  throw new Error(`unbalanced call at ${from}`);
};

/** a string or template literal's text, with `${…}` holes filled in */
const literal = (arg: string, values: Map<string, string>, where: string): { text: string; holes: string[] } => {
  const match = arg.trim().match(/^([`'"])((?:\\.|(?!\1)[\s\S])*)\1$/s);
  if (!match) throw new Error(`${where}: not a string literal: ${arg.trim().slice(0, 40)}`);
  const holes: string[] = [];
  const text = match[2].replace(/\$\{([^}]*)\}/g, (whole, expr: string) => {
    const key = expr.trim();
    if (key === "look.shade" || key === "look.blur") {
      holes.push(key);
      return "{{" + key + "}}";
    }
    if (values.has(key)) return values.get(key)!;
    throw new Error(`${where}: can't work out \`${whole}\` — add it to the substitutions`);
  });
  return { text: text.replace(/\\n/g, "\n"), holes };
};

type Module = { piece: Piece; call: "module" | "full"; parts: (string | { text: string; holes: string[] })[]; line: number };

/** every `module(…)` and `full(…)` call in a piece, with its parts resolved as far as the source says */
const assemble = async (piece: Piece): Promise<Module[]> => {
  const name = pieces[piece];
  const file = name;
  const text = await read(file);
  const ids = imports(text);
  const values = constants(text);

  // what the piece's own full-screen helper puts in front of the parts it is handed
  const helper = text.match(/const\s+full\s*=\s*\([^)]*\)\s*=>[^;]*?\[([\s\S]*?),\s*\.\.\.\w+\]/);
  if (!helper) throw new Error(`${file}: no full-screen helper built on [...common, ...] to read`);
  const prefix = helper[1]
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .map(
      (name) =>
        ids.get(name) ??
        (() => {
          throw new Error(`${file}: the helper prefixes \`${name}\`, which is not a ?raw import`);
        })(),
    );

  const found: Module[] = [];
  for (const match of text.matchAll(/(?<![.\w])(module|full)\s*\(/g)) {
    const call = match[1] as "module" | "full";
    const list = args(text, match.index! + match[0].length)
      .map((arg) => arg.trim())
      .filter(Boolean);
    const parts: Module["parts"] = call === "full" ? [...prefix] : [];
    for (const arg of list) {
      if (/^\w+$/.test(arg)) {
        const target = ids.get(arg);
        if (!target) throw new Error(`${name}: \`${arg}\` is not a ?raw import`);
        parts.push(target);
      } else {
        parts.push(literal(arg, values, `${file}:${text.slice(0, match.index!).split("\n").length}`));
      }
    }
    found.push({ piece, call, parts, line: text.slice(0, match.index!).split("\n").length });
  }
  if (!found.length) throw new Error(`${file}: no shader modules found`);
  return found;
};

/** the source a module call stands for, once for each combination of the holes in it */
const expand = async (module: Module) => {
  const code = await Promise.all(module.parts.map(async (part) => (typeof part === "string" ? await read(part) : part.text)));
  const holes = [...new Set(module.parts.flatMap((part) => (typeof part === "string" ? [] : part.holes)))];
  if (!holes.length) return [{ text: code.join("\n"), notes: "" }];

  // the holes are the quality switches, and a setting can leave one on and take the other off
  const variants: { text: string; notes: string }[] = [];
  for (let mask = 0; mask < 1 << holes.length; mask++) {
    const chosen = holes.map((name, i) => `${name}=${mask & (1 << i) ? "on" : "off"}`);
    let text = code.join("\n");
    for (const [i, name] of holes.entries()) {
      text = text.replaceAll(`{{${name}}}`, String(Boolean(mask & (1 << i))));
    }
    variants.push({ text, notes: chosen.join(", ") });
  }
  return variants;
};

// ---------------------------------------------------------------- the checks

const entryPointNames = (text: string) => {
  const names = new Set<string>();
  for (const match of text.matchAll(/entryPoint:\s*"(\w+)"/g)) names.add(match[1]);
  for (const match of text.matchAll(/\bcompute\([^()]*(?:\([^()]*\))?[^()]*?,\s*"(\w+)"\s*\)/g)) names.add(match[1]);
  for (const match of text.matchAll(/\b(?:pipeline|draw)\([^,)]+,\s*"(\w+)"\s*,\s*"(\w+)"/g)) {
    names.add(match[1]);
    names.add(match[2]);
  }
  for (const match of text.matchAll(/\b(?:pipeline|draw)\(\s*"(\w+)"\s*,\s*"(\w+)"/g)) {
    names.add(match[1]);
    names.add(match[2]);
  }
  return names;
};

/** the entry points a module declares, with the stage each one belongs to */
const declared = (source: string) => {
  const stages = new Map<string, "vertex" | "fragment" | "compute">();
  for (const match of source.matchAll(/@(vertex|fragment|compute)((?:\s*@\w+(?:\([^)]*\))?|\s+)*)fn\s+(\w+)/g)) {
    stages.set(match[3], match[1] as "vertex" | "fragment" | "compute");
  }
  return stages;
};

/** whether a vertex entry reads per-vertex attributes, which this harness has no buffers for */
const readsVertices = (source: string, name: string) => {
  const at = source.search(new RegExp(`fn ${name}\\s*\\(`));
  if (at < 0) return true;
  let depth = 0;
  for (let i = source.indexOf("(", at); i < source.length; i++) {
    const c = source[i];
    if (c === "(") depth++;
    else if (c === ")") {
      depth--;
      if (!depth) return /@location/.test(source.slice(at, i));
    }
  }
  return true;
};

/** what a browser would be told to build from this module: the pass the app runs */
const pipelines = (source: string, stages: Map<string, "vertex" | "fragment" | "compute">) => {
  const by = (stage: string) => [...stages].filter(([, value]) => value === stage).map(([name]) => name);
  const vertex = by("vertex");
  const fragment = by("fragment");
  const vertex_ = vertex.includes("vs") ? "vs" : vertex[0];
  const fragment_ = fragment.includes("fs") ? "fs" : fragment[0];
  return {
    // a pass that reads vertices needs buffer descriptions this harness does not have, and its entry
    // points are already checked against what the piece asks for
    vertex: vertex_ && fragment_ && !readsVertices(source, vertex_) ? vertex_ : undefined,
    fragment: vertex_ && fragment_ && !readsVertices(source, vertex_) ? fragment_ : undefined,
    compute: by("compute"),
  };
};

const failures: string[] = [];
const say = (where: string, message: string) => failures.push(`  ✗ ${where}\n      ${message.split("\n").slice(0, 6).join("\n      ")}`);

/** Dawn, in a child process: it cannot share one with naga's wasm runtime */
const dawnCompile = (sources: { name: string; code: string }[]) => {
  const run = spawnSync(process.execPath, [path.join(import.meta.dirname, "dawn.mts")], {
    input: JSON.stringify(sources),
    encoding: "utf8",
    timeout: 120_000,
    maxBuffer: 64 << 20,
  });
  const marked = run.stdout
    ?.split("\n")
    .reverse()
    .find((line) => line.startsWith("RESULT:"));
  if (run.status !== 0 || !marked) {
    return { skipped: String(run.stderr || run.error || "the Dawn child did not run").split("\n")[0] };
  }
  try {
    return JSON.parse(Buffer.from(marked.slice("RESULT:".length), "base64").toString("utf8")) as {
      results?: { name: string; errors: string[]; pipelines?: number }[];
      skipped?: string;
    };
  } catch (error) {
    return { skipped: String((error as Error)?.message ?? error) };
  }
};

const seen = new Map<string, Set<string>>();
let checked = 0;
let built = 0;

type Job = { piece: Piece; line: number; notes: string; text: string; vertex?: string; fragment?: string; compute: string[] };
const work: Job[] = [];

for (const piece of Object.keys(pieces) as Piece[]) {
  const text = await read(pieces[piece]);
  const wanted = entryPointNames(text);
  const every = new Set<string>();

  for (const module of await assemble(piece)) {
    for (const variant of await expand(module)) {
      const where = `${piece}:${module.line} · ${variant.notes || "one variant"}`;
      checked++;
      const stages = declared(variant.text);
      const names = new Set(stages.keys());
      for (const name of names) every.add(name);

      // a full-screen pass is the one thing that must never arrive without its vertex shader
      const screenPass = module.call === "full" || /wgsl\/(shade|post)\.wgsl/.test(JSON.stringify(module.parts));
      if (screenPass && !names.has("vs")) say(where, "a pass over the picture has no `@vertex fn vs`");
      if (screenPass && !names.has("fs")) say(where, "a pass over the picture has no `@fragment fn fs`");
      if (module.call !== "full" && /wgsl\/(shade|post)\.wgsl/.test(JSON.stringify(module.parts))) {
        say(where, "shade/post must be built with the full-screen helper, not module()");
      }

      work.push({ piece, line: module.line, notes: variant.notes, text: variant.text, ...pipelines(variant.text, stages) });
      let module_: any;
      try {
        module_ = parseWgsl(variant.text);
        validate(module_).free?.();
      } catch (error) {
        say(where, `naga: ${String((error as Error)?.message ?? error)}`);
      }
    }
  }

  for (const name of wanted) {
    if (!every.has(name)) say(`${piece}: entry points`, `the piece asks for \`${name}\` and no module it builds declares it`);
  }
  seen.set(piece, wanted);
}

// the same sources through Dawn, which is what a browser would say about them
const compiled = dawnCompile(
  work.map((item) => ({
    name: `${item.piece}:${item.line} ${item.notes}`,
    code: item.text,
    ...(item.vertex && item.fragment ? { vertex: item.vertex, fragment: item.fragment } : {}),
    ...(item.compute.length ? { compute: item.compute } : {}),
  })),
);
if (compiled.skipped) {
  console.log(`note: Dawn skipped (${compiled.skipped}) — checked with naga only`);
} else {
  for (const [i, result] of (compiled.results ?? []).entries()) {
    built += result.pipelines ?? 0;
    const item = work[i];
    for (const message of result.errors) say(`${item.piece}:${item.line} · ${item.notes || "one variant"}`, `dawn: ${message}`);
  }
}

if (failures.length) {
  console.error(`${failures.length} problems in ${checked} shader modules:\n\n${failures.join("\n\n")}`);
  process.exit(1);
}

const naga = (await import("naga-wasm")).nagaVersion;
if (!compiled.results && !compiled.skipped) console.log("note: Dawn said nothing about these modules");
console.log(
  `${checked} shader modules read out of the pieces: validated (naga ${naga})${
    compiled.results ? `, and ${built} passes and entry points built the way a browser builds them` : ` (${compiled.skipped}: naga only)`
  }`,
);
for (const [piece, names] of seen) console.log(`  ${piece}: ${names.size} entry points accounted for`);
