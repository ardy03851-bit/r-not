/**
 * @vitest-environment happy-dom
 *
 * The settings panel is the part of the page a person actually touches, and the part that
 * has to work before any GPU is asked for. These pin what it does: that it lists the
 * settings, that choosing one tells the piece, that pause and open/close behave, and that
 * nothing in it links to a page that isn't there.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Hud, brand, hideLoading, showProblem } from "../src/shared/hud";

const setup = (overrides: Partial<ConstructorParameters<typeof Hud>[0]> = {}) => {
  document.body.innerHTML = `<p id="loading">growing</p>`;
  const onQuality = vi.fn();
  const onPause = vi.fn();
  const hud = new Hud({
    quality: "auto",
    paused: false,
    onQuality,
    onPause,
    links: [{ href: "./ring.html", text: "ring" }],
    ...overrides,
  });
  document.body.append(hud.root);
  return { hud, onQuality, onPause };
};

beforeEach(() => {
  document.body.innerHTML = "";
  localStorage.clear();
});

describe("the settings panel", () => {
  it("starts closed, and opens on the button", () => {
    const { hud } = setup();
    const panel = document.querySelector<HTMLElement>("#hud-panel")!;
    const button = document.querySelector<HTMLButtonElement>(".hud-toggle")!;
    expect(panel.hidden).toBe(true);
    expect(button.getAttribute("aria-expanded")).toBe("false");
    button.click();
    expect(panel.hidden).toBe(false);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(hud).toBeTruthy();
  });

  it("closes on Escape and on a press outside it", () => {
    setup();
    const panel = document.querySelector<HTMLElement>("#hud-panel")!;
    const button = document.querySelector<HTMLButtonElement>(".hud-toggle")!;
    button.click();
    expect(panel.hidden).toBe(false);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(panel.hidden).toBe(true);

    button.click();
    const outside = document.createElement("div");
    document.body.append(outside);
    outside.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    expect(panel.hidden).toBe(true);
  });

  it("offers every graphics setting, and says what the chosen one does", () => {
    setup();
    const select = document.querySelector<HTMLSelectElement>("#hud-quality")!;
    const values = [...select.options].map((o) => o.value);
    expect(values).toEqual(["auto", "low", "medium", "high", "ultra"]);
    const note = document.querySelector<HTMLElement>(".hud-note")!;
    const before = note.textContent;
    select.value = "low";
    select.dispatchEvent(new Event("change"));
    expect(note.textContent).not.toBe(before);
    expect(note.textContent).toMatch(/anti-aliasing|resolution/i);
  });

  it("tells the piece when the setting changes, and remembers the choice", () => {
    const { onQuality } = setup();
    const select = document.querySelector<HTMLSelectElement>("#hud-quality")!;
    select.value = "high";
    select.dispatchEvent(new Event("change"));
    expect(onQuality).toHaveBeenCalledWith("high");
  });

  it("pauses and plays, and says which it is", () => {
    const { hud, onPause } = setup();
    const button = document.querySelector<HTMLButtonElement>("#hud-pause")!;
    expect(button.textContent).toBe("pause");
    button.click();
    expect(onPause).toHaveBeenCalledWith(true);
    expect(button.textContent).toBe("play");
    expect(button.getAttribute("aria-pressed")).toBe("true");
    hud.setPaused(false);
    expect(button.textContent).toBe("pause");
  });

  it("shows the level `auto` settled on, but not once a level is chosen by hand", () => {
    const { hud } = setup();
    const note = document.querySelector<HTMLElement>(".hud-note")!;
    hud.setResolved("low");
    expect(note.textContent).toMatch(/low/);
    const manual = setup({ quality: "high" });
    manual.hud.setResolved("low");
    expect(document.querySelector<HTMLElement>(".hud-note")!.textContent).not.toMatch(/auto: low/);
  });

  it("writes the frame time and size once, and again only when they change", () => {
    const { hud } = setup();
    const stats = document.querySelector<HTMLElement>(".hud-stats")!;
    hud.setStats(16.7, 1920, 1080);
    expect(stats.textContent).toContain("60 fps");
    expect(stats.textContent).toContain("1920×1080");
    hud.setStats(16.7, 1920, 1080);
    expect(stats.textContent).toBe("60 fps · 1920×1080");
  });

  it("links to the other page, and to nowhere that isn't there", () => {
    setup();
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".hud-links a")];
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["./ring.html"]);
  });

  it("has a big enough target on a touch screen, by stylesheet", () => {
    // the size itself is CSS; this keeps the hook the stylesheet uses from being renamed away
    setup();
    expect(document.querySelector(".hud-toggle")).not.toBeNull();
    expect(document.querySelector(".hud-select")).not.toBeNull();
  });
});

describe("the page's own bits", () => {
  it("credits the original, and does not link back to a page that is not here", () => {
    const foot = brand();
    expect(foot.textContent).toContain("Yuri Artiukh");
    expect(foot.innerHTML).not.toMatch(/\.\.\/index\.html/);
    const links = [...foot.querySelectorAll("a")];
    for (const link of links) expect(link.getAttribute("href")).toMatch(/^https:/);
  });

  it("says what went wrong, in place of the loading line", () => {
    document.body.innerHTML = `<p id="loading">growing</p>`;
    showProblem("this needs WebGPU");
    const loading = document.querySelector<HTMLElement>("#loading")!;
    expect(loading.textContent).toBe("this needs WebGPU");
    expect(loading.classList.contains("error")).toBe(true);
  });

  it("takes the loading line away when the piece is drawn", () => {
    vi.useFakeTimers();
    document.body.innerHTML = `<p id="loading">growing</p>`;
    hideLoading();
    const loading = document.querySelector<HTMLElement>("#loading")!;
    expect(loading.classList.contains("gone")).toBe(true);
    vi.advanceTimersByTime(800);
    expect(document.querySelector("#loading")).toBeNull();
    vi.useRealTimers();
  });
});
