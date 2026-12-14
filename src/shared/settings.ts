/**
 * What the piece costs to draw, and how it is picked.
 *
 * Every part of it is a choice with a price: more pixels, more samples per pixel, more
 * strands on the moss ball, and the pass that darkens a leaf against the leaves around it.
 * A tablet on Safari has a fraction of a desktop's fill rate, so the defaults lean low
 * there, and the tuner below gives up resolution when frames start to hurt.
 */

export const QUALITIES = ["auto", "low", "medium", "high", "ultra"] as const;
export type Quality = (typeof QUALITIES)[number];

/** what each quality setting actually turns on */
export type Look = {
  /** multisamples per pixel: 1 means no anti-aliasing */
  samples: 1 | 4;
  /** render size as a multiple of the CSS size, before the budget below and the tuner */
  scale: number;
  /** the most pixels drawn at once, however large the screen */
  budget: number;
  /** share of the moss ball's strands */
  strands: number;
  /** leaves on each shoot in the mesh */
  leaves: number;
  /** the pass that shades moss leaf against leaf: the single most expensive one per pixel */
  shade: boolean;
  /** depth of field in the lens */
  blur: boolean;
  /** share of the moss the stones are planted with */
  shoots: number;
};

export const LOOKS: Record<"touch" | "desktop", Record<Exclude<Quality, "auto">, Look>> = {
  touch: {
    low: {
      samples: 1,
      scale: 0.75,
      budget: 1_200_000,
      strands: 0.35,
      leaves: 10,
      shade: false,
      blur: true,
      shoots: 0.55,
    },
    medium: {
      samples: 1,
      scale: 1,
      budget: 2_000_000,
      strands: 0.6,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 0.8,
    },
    high: {
      samples: 4,
      scale: 1,
      budget: 2_900_000,
      strands: 1,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 1,
    },
    ultra: {
      samples: 4,
      scale: 1.5,
      budget: 4_500_000,
      strands: 1,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 1,
    },
  },
  desktop: {
    low: {
      samples: 1,
      scale: 0.75,
      budget: 2_000_000,
      strands: 0.35,
      leaves: 10,
      shade: false,
      blur: true,
      shoots: 0.55,
    },
    medium: {
      samples: 4,
      scale: 1,
      budget: 3_200_000,
      strands: 0.7,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 0.8,
    },
    high: {
      samples: 4,
      scale: 1.25,
      budget: 5_200_000,
      strands: 1,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 1,
    },
    ultra: {
      samples: 4,
      scale: 2,
      budget: 8_000_000,
      strands: 1,
      leaves: 18,
      shade: true,
      blur: true,
      shoots: 1,
    },
  },
};

/** one line for the settings panel */
export const LOOK_NOTES: Record<Quality, string> = {
  auto: "picks a starting point for this device, then adjusts while it runs",
  low: "half resolution, no anti-aliasing, fewer strands",
  medium: "full resolution, 4× anti-aliasing, most strands",
  high: "every pixel of a retina screen, all strands",
  ultra: "supersampled, for a desktop with a fast GPU",
};

export type Device = {
  touch: boolean;
  ipad: boolean;
  mobile: boolean;
  reducedMotion: boolean;
};

export function deviceProfile(win: Window = window): Device {
  const touch = (navigator.maxTouchPoints ?? 0) > 0;
  const ua = navigator.userAgent ?? "";
  // iPadOS reports itself as a Mac; the touch points give it away
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch);
  const mobile = /Android|iPhone|iPod/.test(ua) || (win.innerWidth ?? 9999) < 640;
  return {
    touch,
    ipad,
    mobile,
    reducedMotion: win.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  };
}

/** the preset `auto` starts from: a tablet is the one that has to be careful */
export function autoQuality(device: Device): Exclude<Quality, "auto"> {
  if (device.touch || device.mobile) return "low";
  return "medium";
}

export function lookFor(quality: Quality, device: Device): Look {
  const level = quality === "auto" ? autoQuality(device) : quality;
  return LOOKS[device.touch || device.mobile ? "touch" : "desktop"][level];
}

const KEY = "moss:quality";

/** the setting, from a link if it has one, then what was chosen last time */
/** the address's query. A bare `location` is a global in a page and nowhere else, so it is reached for */
export function search(): string {
  return globalThis.location?.search ?? "";
}

export function readQuality(search = globalThis.location?.search ?? "", storage: Storage | null = safeStorage()): Quality {
  const asked = new URLSearchParams(search).get("quality");
  if (asked && (QUALITIES as readonly string[]).includes(asked)) return asked as Quality;
  try {
    const kept = storage?.getItem(KEY);
    if (kept && (QUALITIES as readonly string[]).includes(kept)) return kept as Quality;
  } catch {
    // private windows refuse, and then it just picks for itself
  }
  return "auto";
}

export function writeQuality(quality: Quality, storage: Storage | null = safeStorage()) {
  try {
    storage?.setItem(KEY, quality);
  } catch {
    // the panel still works, it just won't remember
  }
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

/**
 * Gives up resolution when frames are slow, and takes it back when there is room.
 * It is deliberately slow to react: a hitch while a tab is coming back, or a slider being
 * dragged, must not leave the piece blurry. `ratio` scales the preset's own resolution.
 */
export type Tuner = {
  /** how much of the preset's resolution is being used, 0.3 to 1.5 */
  ratio: number;
  /** the average frame time, in milliseconds */
  ms: number;
  /** frames since the last decision */
  frames: number;
  /** where it starts, so a slow machine doesn't spend its first second at the top */
  ceiling: number;
};

export function createTuner(ceiling = 1, ms = 16.7): Tuner {
  return { ratio: ceiling, ms, frames: 0, ceiling };
}

/**
 * One frame's elapsed time. Returns true when the ratio changed, so the caller knows to
 * rebuild its textures. Gaps over 300ms are a hidden tab or a tab switch, not a slow frame.
 */
export function tune(tuner: Tuner, elapsed: number, target = 60): boolean {
  if (!(elapsed > 0) || elapsed > 300) {
    tuner.frames = 0;
    return false;
  }
  tuner.ms += (elapsed - tuner.ms) * 0.1;
  if (++tuner.frames < 45) return false;
  tuner.frames = 0;
  const budget = 1000 / target;
  if (tuner.ms > budget * 1.35 && tuner.ratio > 0.3) {
    tuner.ratio = Math.max(0.3, tuner.ratio * 0.85);
    return true;
  }
  if (tuner.ms < budget * 0.7 && tuner.ratio < tuner.ceiling) {
    tuner.ratio = Math.min(tuner.ceiling, tuner.ratio * 1.1);
    return true;
  }
  return false;
}

/** how many device pixels a CSS pixel is worth: the preset, the tuner, and the pixel budget */
export function pixelRatio(look: Look, tuner: Tuner, cssWidth: number, cssHeight: number): number {
  const wanted = Math.min(typeof devicePixelRatio === "number" ? devicePixelRatio : 1, look.scale * tuner.ratio);
  const afford = Math.sqrt(look.budget / Math.max(1, cssWidth * cssHeight));
  return Math.max(0.25, Math.min(wanted, afford));
}
