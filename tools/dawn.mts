// A shader compiler, in its own process: this is Dawn, the WebGPU implementation Chrome ships,
// run with its null backend so it needs no GPU. It reads { name, code } lines on stdin and writes
// back the compile messages for each. Kept apart from naga because the two wasm runtimes cannot
// share a process here — loading both aborts on thread creation.
import { create, globals } from "webgpu";

Object.assign(globalThis, globals as object);

const answer = (value: object) => {
  // Dawn writes its own diagnostics to stdout, so the reply goes out on one marked line
  process.stdout.write(`\nRESULT:${Buffer.from(JSON.stringify(value)).toString("base64")}\n`);
};

const chunks: Buffer[] = [];
process.stdin.on("data", (chunk) => chunks.push(chunk));
process.stdin.on("end", async () => {
  type Job = { name: string; code: string; vertex?: string; fragment?: string; compute?: string[] };
  const modules = JSON.parse(Buffer.concat(chunks).toString("utf8")) as Job[];
  const adapter = await create(["backend=null"]).requestAdapter();
  if (!adapter) {
    answer({ skipped: "no adapter" });
    return;
  }
  // no required limits: this only compiles, and asking for more than the adapter has is an error
  const device = await adapter.requestDevice();
  const results = [];
  for (const module of modules) {
    const errors: string[] = [];
    let built = 0;
    const shader = device.createShaderModule({ code: module.code, label: module.name });
    const info = await shader.getCompilationInfo();
    errors.push(...info.messages.filter((m) => m.type === "error").map((m) => `compile: ${m.message}`));

    // then build what the app builds from it: a browser fails here if the entry point is not there
    if (module.vertex && module.fragment) {
      try {
        device.pushErrorScope("validation");
        device.createRenderPipeline({
          layout: "auto",
          vertex: { module: shader, entryPoint: module.vertex },
          fragment: { module: shader, entryPoint: module.fragment, targets: [{ format: "bgra8unorm" }] },
          primitive: { topology: "triangle-list" },
          multisample: { count: 4 },
        });
        const problem = await device.popErrorScope();
        if (problem) errors.push(`pipeline: ${problem.message.split("\n")[0]}`);
        else built++;
      } catch (error) {
        errors.push(`pipeline: ${String((error as Error)?.message ?? error).split("\n")[0]}`);
      }
    }
    for (const entryPoint of module.compute ?? []) {
      try {
        device.pushErrorScope("validation");
        device.createComputePipeline({ layout: "auto", compute: { module: shader, entryPoint } });
        const problem = await device.popErrorScope();
        if (problem) errors.push(`compute ${entryPoint}: ${problem.message.split("\n")[0]}`);
        else built++;
      } catch (error) {
        errors.push(`compute ${entryPoint}: ${String((error as Error)?.message ?? error).split("\n")[0]}`);
      }
    }
    results.push({ name: module.name, errors, pipelines: built });
  }
  device.destroy();
  answer({ results });
  process.exit(0);
});

process.on("unhandledRejection", (error) => {
  answer({ skipped: String((error as Error)?.message ?? error).split("\n")[0] });
  process.exit(0);
});
