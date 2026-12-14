/** WebGPU, once, for both pieces: the adapter, the device, and what can go wrong. */

export type Gpu = {
  adapter: GPUAdapter;
  device: GPUDevice;
  /** the canvas format the browser prefers */
  format: GPUTextureFormat;
};

/** is there a WebGPU here at all? Asked before anything is built, so the page can say why not */
export const hasWebGpu = (): boolean => typeof navigator !== "undefined" && "gpu" in navigator && !!navigator.gpu;

/**
 * A page-level explanation for the one thing that stops the piece dead.
 * Safari 26 on iPadOS has WebGPU; older ones do not, and there is nothing to fall back on.
 */
export function webGpuAdvice(): string {
  const apple = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent ?? "") || /Safari/.test(navigator.userAgent ?? "");
  return apple
    ? "This piece is drawn with WebGPU, which Safari 26 and newer have. Update iPadOS or macOS to get it, or open this page in a current Chrome."
    : "This piece is drawn with WebGPU. Try a current version of Chrome, Edge, or Safari 26 and newer.";
}

export async function openGpu(onLost?: (reason: string) => void): Promise<Gpu> {
  if (!hasWebGpu()) throw new Error(webGpuAdvice());
  const adapter = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance",
  });
  if (!adapter) throw new Error(webGpuAdvice());
  const device = await adapter.requestDevice({
    // only what this needs, so a browser asking for its own limits still gets a device
    requiredLimits: {
      maxStorageBufferBindingSize: adapter.limits.maxStorageBufferBindingSize,
      maxBufferSize: adapter.limits.maxBufferSize,
      maxStorageBuffersPerShaderStage: 8,
    },
  });
  device.addEventListener("uncapturederror", (event) => {
    console.error("gpu:", (event as GPUUncapturedErrorEvent).error.message);
  });
  device.lost.then((info) => {
    if (info.reason === "destroyed") return;
    console.error("gpu lost:", info.message);
    onLost?.(info.message);
  });
  return { adapter, device, format: navigator.gpu.getPreferredCanvasFormat() };
}

/** two triangles over the whole screen, for the passes that work on the picture itself */
export const screenVertex = /* wgsl */ `
struct Screen {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs(@builtin(vertex_index) i: u32) -> Screen {
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  var o: Screen;
  o.clip = vec4f(c * 2.0 - 1.0, 0.0, 1.0);
  o.uv = vec2f(c.x, 1.0 - c.y);
  return o;
}
`;

/** enough of a yes to start: `navigator.gpu` exists and can be asked. A lost adapter is told apart later */
export const canTryWebGpu = (): boolean => hasWebGpu();
