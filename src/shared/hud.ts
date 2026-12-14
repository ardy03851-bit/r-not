/**
 * The little interface round the picture: a panel with the graphics quality, a pause, and
 * what the frame is actually managing. It is plain DOM on purpose: a settings menu should
 * not depend on a graphics library, and it has to work before WebGPU is even asked for.
 */

import "./hud.css";
import { LOOK_NOTES, QUALITIES, type Quality } from "./settings";

export type HudOptions = {
  /** the setting to start with */
  quality: Quality;
  /** called with the new setting when it is chosen */
  onQuality: (quality: Quality) => void;
  /** whether the animation is running, and how to stop it */
  paused: boolean;
  onPause: (paused: boolean) => void;
  /** other links for the panel's foot, like the ring's other page */
  links?: { href: string; text: string }[];
};

/** a frame time in words, for the status line */
const rate = (ms: number) => (ms > 0 ? `${Math.min(999, Math.round(1000 / ms))} fps` : "– fps");

export class Hud {
  readonly root: HTMLElement;
  private readonly panel: HTMLElement;
  private readonly toggle: HTMLButtonElement;
  private readonly select: HTMLSelectElement;
  private readonly pauseButton: HTMLButtonElement;
  private readonly note: HTMLElement;
  private readonly stats: HTMLElement;
  private readonly options: HudOptions;
  private paused: boolean;
  private quality: Quality;
  private lastStats = "";

  constructor(options: HudOptions) {
    this.options = options;
    this.paused = options.paused;
    this.quality = options.quality;

    this.root = document.createElement("div");
    this.root.className = "hud";

    this.toggle = document.createElement("button");
    this.toggle.type = "button";
    this.toggle.className = "hud-toggle";
    this.toggle.setAttribute("aria-label", "settings");
    this.toggle.setAttribute("aria-expanded", "false");
    this.toggle.setAttribute("aria-controls", "hud-panel");
    this.toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1"/></svg>`;

    this.panel = document.createElement("div");
    this.panel.className = "hud-panel";
    this.panel.id = "hud-panel";
    this.panel.hidden = true;
    this.panel.setAttribute("role", "dialog");
    this.panel.setAttribute("aria-label", "settings");

    const heading = document.createElement("h2");
    heading.textContent = "picture";

    const qualityRow = document.createElement("div");
    qualityRow.className = "hud-row";
    const qualityLabel = document.createElement("label");
    qualityLabel.textContent = "graphics";
    qualityLabel.htmlFor = "hud-quality";
    this.select = document.createElement("select");
    this.select.className = "hud-select";
    this.select.id = "hud-quality";
    for (const quality of QUALITIES) {
      const option = document.createElement("option");
      option.value = quality;
      option.textContent = quality;
      this.select.append(option);
    }
    this.select.value = this.quality;
    this.select.addEventListener("change", () => {
      this.quality = this.select.value as Quality;
      this.note.textContent = LOOK_NOTES[this.quality];
      this.options.onQuality(this.quality);
    });
    qualityRow.append(qualityLabel, this.select);

    this.note = document.createElement("p");
    this.note.className = "hud-note";
    this.note.textContent = LOOK_NOTES[this.quality];

    const pauseRow = document.createElement("div");
    pauseRow.className = "hud-row";
    const pauseLabel = document.createElement("label");
    pauseLabel.textContent = "motion";
    pauseLabel.htmlFor = "hud-pause";
    this.pauseButton = document.createElement("button");
    this.pauseButton.type = "button";
    this.pauseButton.className = "hud-button";
    this.pauseButton.id = "hud-pause";
    this.pauseButton.addEventListener("click", () => {
      this.paused = !this.paused;
      this.paintPause();
      this.options.onPause(this.paused);
    });
    pauseRow.append(pauseLabel, this.pauseButton);

    this.stats = document.createElement("p");
    this.stats.className = "hud-stats";
    this.stats.setAttribute("aria-live", "off");

    const links = document.createElement("div");
    links.className = "hud-links";
    for (const link of options.links ?? []) {
      const a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.text;
      links.append(a);
    }
    this.panel.append(heading, qualityRow, this.note, pauseRow);
    if (links.childElementCount) this.panel.append(links);
    this.panel.append(this.stats);

    this.toggle.addEventListener("click", () => this.setOpen(this.panel.hidden));
    // a click anywhere else puts it away, but not a drag of the picture underneath
    document.addEventListener("pointerdown", (event) => {
      if (this.panel.hidden) return;
      if (!this.root.contains(event.target as Node)) this.setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !this.panel.hidden) {
        this.setOpen(false);
        this.toggle.focus();
      }
    });

    this.root.append(this.panel, this.toggle);
    this.paintPause();
  }

  setOpen(open: boolean) {
    this.panel.hidden = !open;
    this.toggle.setAttribute("aria-expanded", String(open));
    this.toggle.setAttribute("aria-label", open ? "close settings" : "settings");
  }

  setPaused(paused: boolean) {
    this.paused = paused;
    this.paintPause();
  }

  /** once every few frames is plenty; the string rarely changes */
  setStats(ms: number, width: number, height: number) {
    const text = `${rate(ms)} · ${width}×${height}`;
    if (text === this.lastStats) return;
    this.lastStats = text;
    this.stats.textContent = text;
  }

  /** shows the quality the piece settled on, when `auto` picked it */
  setResolved(level: Exclude<Quality, "auto">) {
    if (this.quality !== "auto") return;
    this.note.textContent = `${LOOK_NOTES.auto}: ${level}. ${LOOK_NOTES[level]}`;
  }

  private paintPause() {
    this.pauseButton.textContent = this.paused ? "play" : "pause";
    this.pauseButton.setAttribute("aria-pressed", String(this.paused));
  }

  destroy() {
    this.root.remove();
  }
}

/** puts the loading line into an error state, and says what to do about it */
export function showProblem(message: string) {
  const loading = document.querySelector<HTMLElement>("#loading");
  if (!loading) return;
  loading.classList.add("error");
  loading.classList.remove("gone");
  loading.textContent = message;
}

export function hideLoading() {
  const loading = document.querySelector<HTMLElement>("#loading");
  if (!loading) return;
  loading.classList.add("gone");
  // keep it out of the way of a screen reader once it is gone, but leave it to fade
  setTimeout(() => loading.remove(), 700);
}

/**
 * The credit line, bottom left, as text so both pages share it. It used to begin with a link
 * back to "../index.html", which is the Codevember index on the original site and nothing at
 * all here: a button that went to a page that does not exist. The way between the two pieces
 * is a link in the settings panel instead, and this is only words.
 */
export function brand(): HTMLElement {
  const foot = document.createElement("footer");
  foot.className = "brand";
  foot.innerHTML = `<span>5 Moss · Yuri Artiukh</span><span class="sep">·</span><a href="https://github.com/akella/codevember-2026/tree/main/05-moss" rel="noreferrer">github</a>`;
  return foot;
}
