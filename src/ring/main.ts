/**
 * The ring: moss growing live over a stone, with the forms it can be grown on.
 *
 * The page owns the things that are not the picture — the hint, the form buttons, and the
 * settings panel — and hands the canvas to the piece.
 */

import { brand, hideLoading, Hud, showProblem } from "../shared/hud";
import { canTryWebGpu, webGpuAdvice } from "../shared/gpu";
import { autoQuality, deviceProfile, readQuality, search } from "../shared/settings";
import { createPiece, forms, type FormName } from "./piece";

const canvas = document.querySelector<HTMLCanvasElement>("#stage")!;
const hint = document.querySelector<HTMLElement>("#hint")!;
const picker = document.querySelector<HTMLElement>("#forms")!;
const profile = deviceProfile();

const hud = new Hud({
  quality: readQuality(),
  paused: false,
  onQuality: (quality) => piece?.setQuality(quality),
  onPause: (paused) => (paused ? piece?.pause() : piece?.resume()),
  links: [{ href: "./index.html", text: "triangle" }],
});
hud.setResolved(autoQuality(profile));

// a way back to the other page, for the bottom corner, wherever it fits
const other = document.createElement("a");
other.href = "./index.html";
other.textContent = "triangle";
picker.append(other);
document.body.append(hud.root, brand());

const asked = new URLSearchParams(search()).get("form");
const form: Partial<{ form: FormName }> = asked && asked in forms ? { form: asked as FormName } : {};

let piece: Awaited<ReturnType<typeof createPiece>> | undefined;

if (!canTryWebGpu()) {
  showProblem(webGpuAdvice());
} else {
  createPiece(
    canvas,
    {
      ...form,
      quality: readQuality(),
      onFrame: (ms, width, height) => hud.setStats(ms, width, height),
      onLost: (reason) => showProblem(`The graphics device was lost (${reason}). Reload the page to pick it up again.`),
    },
    () => hint.classList.add("gone"),
  )
    .then((debug) => {
      piece = debug;
      hideLoading();
      if (profile.touch) hint.textContent = "tap the stone to plant moss · pinch to look closer";
      hint.classList.remove("gone");

      const show = () =>
        picker.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === piece?.settings.form)));
      show();
      for (const name of Object.keys(forms) as FormName[]) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = name;
        button.addEventListener("click", async () => {
          await piece?.grow(name);
          show();
        });
        picker.prepend(button);
      }
    })
    .catch((error: unknown) => {
      console.error(error);
      showProblem(String((error as Error)?.message ?? error));
    });
}
