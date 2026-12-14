# Moss

Oscar Reutersvärd's impossible triangle, as pebbles about two centimetres across, with moss
growing on them, and a ball of moss hopping along the top row. Everything is drawn with
WebGPU and nothing is loaded: the stones, the moss and every leaf come from code.

There are two pages. [`index.html`](index.html) is the triangle; [`ring.html`](ring.html) is
where it started, moss growing live over a single stone, which you can tap to plant.

## Running it

```sh
npm install
npm run dev        # http://localhost:5275 — both pages
npm run build      # typecheck, then a static build in dist/
npm run preview    # serve the build
```

Any static host will do; the build is relative-path throughout. WebGPU is required: Safari
26 and newer, or a current Chrome or Edge. On an older browser both pages say so in a
sentence instead of leaving a blank screen.

## Graphics quality

The settings button at the top right opens a panel with the graphics setting, a pause button,
and the frame time and size the piece is actually managing. The setting is remembered, and
can also be put in the address: `?quality=low`, `?quality=ultra`.

| setting  | samples                                                               | resolution            | moss ball                    | leaf shading |
| -------- | --------------------------------------------------------------------- | --------------------- | ---------------------------- | ------------ |
| `low`    | 1                                                                     | 0.75×, smaller budget | about a third of the strands | off          |
| `medium` | 4 (1 on touch)                                                        | 1×                    | most of the strands          | on           |
| `high`   | 4                                                                     | 1× to 1.25×           | all                          | on           |
| `ultra`  | 4                                                                     | 1.5× to 2×            | all                          | on           |
| `auto`   | picks `low` on a touch screen and `medium` on a desktop, then adjusts |

`auto` is the default, and it is the one that matters on a tablet: an iPad is assumed to be
on the low setting, because a retina iPad has a desktop-sized framebuffer attached to a
fraction of a desktop's fill rate. A tuner then watches the frame time and gives up
resolution if it has to, up to a floor of 0.3×, and takes it back when there is room. Long
gaps — a tab coming back — are ignored, so a hidden tab never leaves the picture blurry.

Changing the setting rebuilds the render pipelines and the targets and nothing else: the
stones are baked once, the moss is computed from the clock, and the picture carries on from
the same moment.

## What the tablet fix was

The piece draws several full-screen passes and three to nine million small triangles. On an
iPad that was one frame a second because everything at once was too much:

- **4× multisampling** on three targets, including a 32-bit depth buffer, resolved every
  frame. `low` turns it off.
- **The shade pass**, a per-pixel pass that taps eight neighbours and marches towards the
  sun — the single most expensive thing per pixel. `low` skips it entirely and the lens takes
  the render instead.
- **Resolution**: retina screens asked for 2× on top of everything else. The device pixel
  ratio is now capped by the setting and by a pixel budget.
- **The moss ball's 8000 strands**, each a 30-leaf shoot. `low` draws a third of them.
- **Shoots on the stones**, every one of which the cull walks each frame. `low` plants 55%.
- **Touch input**: the canvas takes `touch-action: none`, the panel and its controls are sized
  for a finger, and `100dvh` keeps Safari's toolbar from covering the bottom of the picture.

## How it is laid out

```
index.html, ring.html         two pages, nothing but a canvas and the entry point
src/shared/
  settings.ts                 the quality levels, the device profile, the tuner
  gpu.ts                      adapter and device, and what to say if there isn't one
  hud.ts, hud.css             the settings panel, the loading line, the credits
  mesh.ts                     surface nets, scatter, and the moss meshes
src/triangle/
  main.ts                     the page: panel, errors, then the piece
  piece.ts                    the piece: bake, compute passes, render loop
src/ring/
  main.ts                     the page: forms, hints, panel
  piece.ts                    the piece: bake, reaction-diffusion, render loop
src/wgsl/                     shaders shared by both pages, screen.wgsl among them
src/wgsl/triangle/            the triangle's own shaders
tools/shaders.mts             every shader module the pieces assemble, through naga and Dawn
tools/dawn.mts                the shader compiler on its own, since Dawn and naga want separate processes
tools/headless.mts            both pages booted in Node against Dawn's null backend
tools/smoke.mjs               both pages in a real browser
tests/                        unit tests, in vitest
```

A page is a canvas and one module. The module owns the things that need no GPU — the error
sentence, the panel, the links — and only then asks the piece for a picture. The piece is a
factory that returns a small debug handle (`window.__triangle`, `window.__moss`) for the
browser tools.

## Testing

```sh
npm test                 # typecheck, unit tests, the shaders, and a headless boot
npm run test:browser     # both pages in a browser, needs Chrome (see below)
```

- **Shaders** (`tools/shaders.mts`): the module lists are read _out of the pieces_, not written
  down here, because a transcribed list is what let an earlier version of this test pass while
  both pages were broken. Each composition is parsed and validated by
  [naga](https://github.com/gfx-rs/wgpu/tree/trunk/naga) and compiled by
  [Dawn](https://developer.chrome.com/docs/web-platform/webgpu), the implementation Chrome
  ships; the full-screen ones are also built as render pipelines, the way a browser builds them,
  and every entry point the pieces name has to exist in something they compose. A hole this
  script cannot fill is an error, never a skip.
- **Headless boot** (`tools/headless.mts`): both pages are bundled, given a `happy-dom` document
  and a canvas whose context is Dawn's null backend, and started. Buffers, bind groups, samplers
  and pipelines are all really created and validated. The null backend runs no compute, so the
  bake comes back empty and the app's own guard is what you see — the rule is: reach a picture,
  or reach that one sentence, and nothing else in the console. It found a bare `location` global,
  a bare `addEventListener`, and an empty bake being drawn instead of reported.
- **Unit** (`tests/`): the tuner and the device profile, the meshes and the level-of-detail
  slices, the settings panel in a DOM, the pages themselves — every link and entry point must
  resolve — and the shape of the shader assembly: that a pass over the picture can only be built
  by the helper that carries `screen.wgsl` with it.
- **Browser** (`tools/smoke.mjs`): loads both pages, flips the setting through every level,
  measures frames, checks pause and that the choice is remembered, and fails on a console
  error. It needs a browser binary with WebGPU:

  ```sh
  node tools/smoke.mjs http://localhost:5275 --chrome /path/to/chrome
  ```

## The piece itself

- **The path** (`wgsl/triangle/path.wgsl`) is a helix. Three equal runs along x, z and y add
  up to a move straight at the viewer, so down that line, in an orthographic view, it closes.
- **The impossible overlap** has no depth order, but any part of it does. The scene is drawn
  twice, either side of a vertical line, with the first run of stones one turn nearer on the
  left only.
- **The moss ball** is long strands on a dark core, and each tip is a damped spring on the
  ball. That has an exact answer — a sum over where the ball has been, weighted by how a
  spring rings — so nothing is simulated or stored and the loop still closes.
- **Moss** is a function of hops since the landing, not a simulation, so it loops exactly.
- **Light** comes from the helix: each stone is shaded by its true neighbours along the path.

The original piece is Yuri Artiukh's for
[Codevember 2026](https://github.com/akella/codevember-2026/tree/main/05-moss); this is that
source, restructured, with the quality settings and the tablet work.
