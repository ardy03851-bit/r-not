/**
 * The triangle: the piece itself, and the page round it.
 *
 * The page does the things that need no GPU at all first — say that WebGPU is missing, or
 * that the browser is too old — so that a device that cannot draw it gets a sentence and
 * not a blank screen. Only then is the piece asked for.
 */

import { brand, hideLoading, Hud, showProblem } from "../shared/hud";
import { canTryWebGpu, webGpuAdvice } from "../shared/gpu";
import { autoQuality, deviceProfile, readQuality } from "../shared/settings";
import { start } from "./piece";

const quality = readQuality();
const device = deviceProfile();

const hud = new Hud({
  quality,
  paused: false,
  onQuality: (chosen) => piece?.setQuality(chosen),
  onPause: (paused) => (paused ? piece?.pause() : piece?.resume()),
  links: [{ href: "./ring.html", text: "ring" }],
});
hud.setResolved(autoQuality(device));
document.body.append(hud.root, brand());

let piece: Awaited<ReturnType<typeof start>> | undefined;

if (!canTryWebGpu()) {
  showProblem(webGpuAdvice());
} else {
  start({
    quality,
    onFrame: (ms, width, height) => hud.setStats(ms, width, height),
    onLost: (reason) => showProblem(`The graphics device was lost (${reason}). Reload the page to pick it up again.`),
  })
    .then((debug) => {
      piece = debug;
      hideLoading();
    })
    .catch((error: unknown) => {
      console.error(error);
      showProblem(String((error as Error)?.message ?? error));
    });
}
