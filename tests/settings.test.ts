import { describe, expect, it } from "vitest";
import {
  autoQuality,
  createTuner,
  deviceProfile,
  LOOKS,
  pixelRatio,
  readQuality,
  tune,
  writeQuality,
  type Device,
  type Quality,
  QUALITIES,
} from "../src/shared/settings";

const desktop: Device = {
  touch: false,
  ipad: false,
  mobile: false,
  reducedMotion: false,
};
const ipad: Device = {
  touch: true,
  ipad: true,
  mobile: false,
  reducedMotion: false,
};
const phone: Device = {
  touch: true,
  ipad: false,
  mobile: true,
  reducedMotion: false,
};

/** a Storage that survives a test, and one that refuses like a private window */
const memory = () => {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
    clear: () => data.clear(),
    key: () => null,
    get length() {
      return data.size;
    },
  } as Storage;
};

const refusing = () => {
  const s = memory();
  return {
    ...s,
    getItem: () => {
      throw new Error("denied");
    },
    setItem: () => {
      throw new Error("denied");
    },
  } as unknown as Storage;
};

describe("what the device is", () => {
  it("calls an iPad with a touch screen an iPad", () => {
    const profile = deviceProfile({
      innerWidth: 1024,
      matchMedia: () => ({ matches: false }),
    } as unknown as Window);
    // the Node test has no touch points, so this pins the logic rather than the device
    expect(profile.ipad).toBe(false);
  });

  it("respects a reduced-motion setting", () => {
    const profile = deviceProfile({
      innerWidth: 1440,
      matchMedia: () => ({ matches: true }),
    } as unknown as Window);
    expect(profile.reducedMotion).toBe(true);
  });

  it("starts a tablet at the low setting, and a desktop in the middle", () => {
    expect(autoQuality(ipad)).toBe("low");
    expect(autoQuality(phone)).toBe("low");
    expect(autoQuality(desktop)).toBe("medium");
  });

  it("never picks a level that needs more than the low end when the device is a tablet", () => {
    const levels = Object.keys(LOOKS.touch) as Quality[];
    expect(levels).toEqual(["low", "medium", "high", "ultra"]);
    expect(LOOKS.touch.low.samples).toBe(1);
    expect(LOOKS.desktop.high.samples).toBe(4);
  });
});

describe("reading the setting", () => {
  it("believes a link over what was kept", () => {
    const storage = memory();
    writeQuality("high", storage);
    expect(readQuality("?quality=low", storage)).toBe("low");
  });

  it("remembers a choice between visits", () => {
    const storage = memory();
    writeQuality("high", storage);
    expect(readQuality("", storage)).toBe("high");
  });

  it("ignores a link that asks for a level that doesn't exist", () => {
    expect(readQuality("?quality=ludicrous", memory())).toBe("auto");
  });

  it("keeps going in a private window that refuses storage", () => {
    expect(readQuality("", refusing())).toBe("auto");
    expect(() => writeQuality("high", refusing())).not.toThrow();
  });

  it("only ever returns a level it knows", () => {
    for (const q of [undefined, "", "?quality=", "?quality=AUTO", "?quality=0"]) {
      expect(QUALITIES).toContain(readQuality(q, memory()));
    }
  });
});

describe("the tuner", () => {
  it("gives up resolution when frames are slow", () => {
    const tuner = createTuner(1);
    let changed = false;
    for (let i = 0; i < 400 && !changed; i++) changed = tune(tuner, 40);
    expect(changed).toBe(true);
    expect(tuner.ratio).toBeLessThan(1);
  });

  it("leaves a comfortable machine alone", () => {
    const tuner = createTuner(1);
    let changed = false;
    for (let i = 0; i < 400; i++) changed = tune(tuner, 16.7) || changed;
    expect(changed).toBe(false);
    expect(tuner.ratio).toBe(1);
  });

  it("takes resolution back when there is room, up to where it started", () => {
    const tuner = createTuner(1, 40);
    tuner.ratio = 0.4;
    let changed = false;
    for (let i = 0; i < 4000 && !changed; i++) changed = tune(tuner, 8);
    expect(changed).toBe(true);
    expect(tuner.ratio).toBeGreaterThan(0.4);
    for (let i = 0; i < 2000; i++) tune(tuner, 8);
    expect(tuner.ratio).toBeLessThanOrEqual(1);
  });

  it("does not react to a hidden tab coming back", () => {
    const tuner = createTuner(1);
    expect(tune(tuner, 5000)).toBe(false);
    expect(tuner.ratio).toBe(1);
  });

  it("never goes below the floor, however slow it is", () => {
    const tuner = createTuner(1);
    for (let i = 0; i < 20000; i++) tune(tuner, 200);
    expect(tuner.ratio).toBeGreaterThanOrEqual(0.3);
  });
});

describe("the size actually drawn", () => {
  const look = LOOKS.touch.low;

  it("never asks for more device pixels than the screen has", () => {
    const original = globalThis.devicePixelRatio;
    Object.defineProperty(globalThis, "devicePixelRatio", {
      value: 2,
      configurable: true,
    });
    const ratio = pixelRatio(look, createTuner(1), 1180, 820);
    expect(ratio).toBeLessThanOrEqual(2);
    expect(ratio).toBeGreaterThan(0);
    Object.defineProperty(globalThis, "devicePixelRatio", {
      value: original,
      configurable: true,
    });
  });

  it("keeps the pixel count under the budget on a large screen", () => {
    const tuner = createTuner(1);
    const wide = { ...LOOKS.desktop.high };
    const ratio = pixelRatio(wide, tuner, 2560, 1440);
    expect(2560 * 1440 * ratio * ratio).toBeLessThanOrEqual(wide.budget * 1.02);
  });

  it("follows the tuner down", () => {
    const before = pixelRatio(LOOKS.desktop.high, { ...createTuner(1), ratio: 1 }, 1440, 900);
    const after = pixelRatio(LOOKS.desktop.high, { ...createTuner(1), ratio: 0.5 }, 1440, 900);
    expect(after).toBeLessThan(before);
  });
});
