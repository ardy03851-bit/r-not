import{V as R,s as Xn,a as $n,b as on,d as an,f as Jn,g as Kn,c as z,M as at,m as rn,e as fe,h as Qn,p as Zn}from"./shoots-DsF0y3sK.js";const es=`// The moss ball: long strands with nothing to remember. Each frame they are worked out whole, from
// where the ball is and how far behind it their tips have been left: see \`strands\` in index.ts.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read_write> draws: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> list: array<u32>;
@group(0) @binding(3) var<storage, read_write> live: array<Shoot>;
@group(0) @binding(4) var<storage, read_write> grown: array<vec2f>;
@group(0) @binding(5) var<uniform> scene: Scene;

/** somewhere along the path that is always near the ball, for finding stones on the right lap */
const NEAR_BALL = 1.25;

/** a strand goes round a stone, not through it */
fn clearOf(p: vec3f) -> vec3f {
  var q = p;
  for (var j = 0u; j < 9u; j++) {
    let c = stoneNear(j, NEAR_BALL);
    let d = boxDistance(q - c, vec3f(STONE), 0.14);
    if (d < 0.05) {
      let a = abs(q - c);
      let s = sign(q - c);
      let out = select(select(vec3f(0.0, 0.0, s.z), vec3f(0.0, s.y, 0.0), a.y >= a.z), vec3f(s.x, 0.0, 0.0), a.x >= a.y && a.x >= a.z);
      q += out * (0.05 - d);
    }
  }
  return q;
}

/** a strand can lie flat against the ball, but not go into it */
fn offBall(dir: vec3f, n: vec3f, least: f32) -> vec3f {
  return normalize(dir + n * max(least - dot(dir, n), 0.0));
}

@compute @workgroup_size(64)
fn ball(@builtin(global_invocation_id) gid: vec3u) {
  let count = arrayLength(&list) / 2u;
  let i = gid.x;
  if (i >= count) { return; }
  let hair = scene.hair[3]; // length, core, share of strands that grow
  if (hash1(i + 911u) > hair.z) { return; }

  // evenly over a sphere, and only the side that shows, with a little over for what sticks out round it
  let y = 1.0 - 2.0 * (f32(i) + 0.5) / f32(count);
  let ring = sqrt(max(1.0 - y * y, 0.0));
  let around = f32(i) * 2.399963;
  let n = vec3f(cos(around) * ring, y, sin(around) * ring);
  if (dot(n, normalize(frame.eye.xyz - scene.ball.xyz)) < -0.3) { return; }

  let seed = hash1(i);
  let seed2 = hash1(i + 7919u);
  let rank = hash1(i + 104729u);

  // the strands of a clump lean in together, into locks, and it is the locks that show as it moves
  let c = worley(n * 2.3 + 4.0);
  let dome = 1.0 - smoothstep(0.15, 0.95, c.d);
  let height = hair.x * (0.55 + 0.45 * dome) * (0.8 + 0.4 * rank);
  // gold on a ball is a stripe, so it keeps to the odd strand rather than a whole clump
  let pick = fract(c.id * 5.7);
  let kind = select(select(0.0, 1.0, pick < scene.moss[3].y), 2.0, rank > 1.0 - scene.moss[3].x * 0.4);

  // long strands are slow ones, and which of the three a strand follows varies a little anyway
  let slow = clamp(1.0 - height / hair.x + (seed2 - 0.5) * 0.7, 0.0, 1.0) * 2.0;
  let q = select(mix(scene.hair[1].xyz, scene.hair[2].xyz, slow - 1.0), mix(scene.hair[0].xyz, scene.hair[1].xyz, slow), slow < 1.0);
  let bend = q / hair.x;

  var inward = c.to - n * dot(c.to, n);
  inward = inward * 0.55 + (hash33(vec3f(f32(i), 5.0, 2.0)) - 0.5) * 0.5;
  let squash = vec3f(scene.shape.y, scene.shape.x, scene.shape.y);

  // near the root it hardly bends: the tip does nearly all the trailing
  let start = scene.ball.xyz + n * hair.y * squash;
  let knee = clearOf(start + offBall(n + bend * 0.3, n, 0.3) * height * 0.55);
  let tip = clearOf(knee + offBall(n + inward + bend * (0.7 + 0.5 * height / hair.x), n, 0.08) * height * 0.6);
  let up = normalize(knee - start);
  let lean = normalize(tip - knee);

  let sun = frame.sun.xyz;
  let facing = smoothstep(-0.45, 0.5, dot(n, sun));
  let reach = facing * sunOn(start + n * height * 0.6, NEAR_BALL, sun, vec4f(scene.ball.xyz, -99.0));
  let open = (0.4 + 0.6 * pow(dome, 0.5)) * (0.5 + 0.5 * rank);

  for (var side = 0u; side < 2u; side++) {
    let middle = scene.balls[side];
    let at = middle.xyz + n * hair.y * squash;
    let x = ((frame.viewProj * vec4f(at, 1.0)).x * 0.5 + 0.5) * frame.size.x;
    let past = (x - scene.line.x) * select(1.0, -1.0, side == 1u);
    if (past > (height * 1.3 + 0.12 * frame.leaf.x) * frame.sun.w / frame.skyTop.w + scene.line.y) { continue; }

    let id = i + side * count;
    live[id] = Shoot(vec4f(at, height), vec4f(up, middle.w), vec4f(lean, reach), vec4f(seed, kind + seed2 * 0.999, open, BALL_LAYER));
    grown[id] = vec2f(1.0, 0.0);
    let slot = atomicAdd(&draws[side * 5u + 1u], 1u);
    list[side * count + slot] = id;
  }
}
`,ts=`// One old stone: a cube whose faces have bowed a little, with worn edges and chips out of them.

struct Bake {
  n: u32,
  seed: f32,
};

@group(0) @binding(0) var<uniform> bake: Bake;
@group(0) @binding(1) var<storage, read_write> sdf: array<f32>;

fn block(p: vec3f, seed: f32) -> f32 {
  let bow = vec3f(fbm(p * 0.75 + seed, 2), fbm(p * 0.75 + seed + 7.0, 2), fbm(p * 0.75 + seed + 13.0, 2)) - 0.5;
  let q = p + bow * 0.2;
  let box = boxDistance(q, vec3f(STONE), 0.2);

  // how much of an edge this is: the second largest coordinate is high only near one
  let a = abs(q);
  let middle = max(min(a.x, a.y), min(max(a.x, a.y), a.z));
  let edge = smoothstep(0.62, 0.96, middle);
  let chips = max(fbm(q * 2.6 + seed + 3.0, 3) - 0.5, 0.0) * 0.42 * edge;

  let wear = fbm(q * 2.9 + seed, 3) - 0.5;
  let pits = fbm(q * 11.0 + seed + 9.0, 3) - 0.5;
  return box - wear * 0.05 - pits * 0.004 + chips;
}

@compute @workgroup_size(4, 4, 4)
fn distance(@builtin(global_invocation_id) id: vec3u) {
  if (any(id >= vec3u(bake.n))) { return; }
  let p = (vec3f(id) + 0.5) / f32(bake.n) * 2.0 * DOM - DOM;
  sdf[(id.z * bake.n + id.y) * bake.n + id.x] = block(p, bake.seed);
}
`,ns=`// Every frame: which shoots are alive, and where. ../moss.wgsl draws from world space, so each live
// shoot is written out where it stands right now, once for each side of the line that it falls on.

const SIDES = 2u;
const DEW = 2u;
const FRUIT = 4u;

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> shoots: array<Shoot>;
@group(0) @binding(2) var<storage, read> fates: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> draws: array<atomic<u32>>; // moss by side, then dew by side
@group(0) @binding(4) var<storage, read_write> list: array<u32>;
@group(0) @binding(5) var<storage, read_write> live: array<Shoot>;
@group(0) @binding(6) var<storage, read_write> grown: array<vec2f>;
@group(0) @binding(7) var<uniform> scene: Scene;

@compute @workgroup_size(128)
fn cull(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  let count = arrayLength(&shoots);
  if (i >= count) { return; }
  let fate = fates[i];
  let stone = u32(fate.z);
  let life = scene.lives[stone];
  // the page plants more shoots than it uses, and the panel says how many of them come up
  if (hash1(i + 555u) > scene.moss[1].w) { return; }
  let g = alive(life.y, fate.x, fate.y, scene.rise.x);
  if (g < 0.02) { return; }

  let s = shoots[i];
  let real = onPath(life.x) + s.root.xyz + s.up.xyz * s.root.w;
  let reach = sunOn(real, life.x, frame.sun.xyz, scene.ball);
  // a stone going by close presses the moss flat, instead of the moss passing through it
  let pressed = mix(0.3, 1.0, smoothstep(0.0, 0.34, roomAt(real, life.x)));

  // as far as any part of it gets from its root, in pixels. A shoot is drawn on both sides of the line
  // if it could cross it, or the line would cut it off: a leaf past its tip, or a spore stalk further
  let beyond = 0.12 * frame.leaf.x + select(0.0, 0.42, fate.w > 0.5);
  let spread = (s.root.w * pressed * 1.2 + beyond) * frame.sun.w / frame.skyTop.w + scene.line.y;

  for (var side = 0u; side < SIDES; side++) {
    let middle = scene.stones[side * 9u + stone];
    let at = middle.xyz + s.root.xyz;
    let x = ((frame.viewProj * vec4f(at, 1.0)).x * 0.5 + 0.5) * frame.size.x;
    let past = (x - scene.line.x) * select(1.0, -1.0, side == 1u);
    if (past > spread) { continue; }

    let id = i + side * count;
    // tips are left behind when a stone sets off, and swing past it when it stops
    let lean = normalize(s.lean.xyz + scene.sways[stone].xyz * scene.moss[3].z);
    live[id] = Shoot(vec4f(at, s.root.w * pressed), vec4f(s.up.xyz, middle.w), vec4f(lean, reach), vec4f(s.look.xyz, f32(stone + 1u)));
    // sporophytes rise from moss that has settled, and go with it
    let rise = smoothstep(0.9, 2.4, life.y) * smoothstep(0.1, 0.6, g);
    grown[id] = vec2f(g, rise);
    let slot = atomicAdd(&draws[side * 5u + 1u], 1u);
    list[side * count + slot] = id;

    if (g > 0.8 && fract(s.look.x * 57.3) < 0.03) {
      let drop = atomicAdd(&draws[(DEW + side) * 5u + 1u], 1u);
      list[(DEW + side) * count + drop] = id;
    }
    if (fate.w > 0.5 && rise > 0.01) {
      let fruit = atomicAdd(&draws[(FRUIT + side) * 5u + 1u], 1u);
      list[(FRUIT + side) * count + fruit] = id;
    }
  }
}
`,Q=`// Reutersvärd's triangle, as a helix. Three runs along x, z and y add up to a move straight at the
// viewer, so seen along that line the path closes on itself while really climbing for ever.

const STEP = 3.2;
const TURN = 9.0;
/** half a stone's side */
const STONE = 0.94;

fn onPath(u: f32) -> vec3f {
  let wind = floor(u / TURN);
  let v = u - wind * TURN;
  let run = vec3f(min(v, 3.0), clamp(v - 6.0, 0.0, 3.0), clamp(v - 3.0, 0.0, 3.0));
  return (run + wind * 3.0) * STEP;
}

fn boxDistance(p: vec3f, b: vec3f, r: f32) -> f32 {
  let q = abs(p) - b + r;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

/** how a place on a stone is doing, \`phi\` hops after the ball landed: it comes at \`first\` over \`rise\`, gone by \`last\` */
fn alive(phi: f32, first: f32, last: f32, rise: f32) -> f32 {
  return smoothstep(first, first + rise, phi) * (1.0 - smoothstep(last - 1.8, last, phi));
}
`,ss=`// What each shoot will be. As in ../plan.wgsl it belongs to a cushion and a tuft, but it also has a
// fate here: when the moss reaches it after a landing, and when it gives out again.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> roots: array<vec4f>; // position and stone, then normal
@group(0) @binding(2) var<storage, read_write> shoots: array<Shoot>;
@group(0) @binding(3) var<storage, read_write> fates: array<vec4f>; // first, last, stone, rank
@group(0) @binding(4) var<uniform> scene: Scene;

@compute @workgroup_size(128)
fn plan(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= arrayLength(&shoots)) { return; }
  let p = roots[i * 2u].xyz;
  let stone = roots[i * 2u].w;
  let n = roots[i * 2u + 1u].xyz;
  let stoneSeed = scene.lives[u32(stone)].z;
  let seed = hash1(i);
  let seed2 = hash1(i + 7919u);
  let rank = hash1(i + 104729u);

  let here = patchAt(p, stoneSeed);
  let dome = here.dome;
  let moss = scene.moss;

  // each tuft is one kind
  let pick = fract(here.id * 5.7);
  let kind = select(select(0.0, 1.0, pick < moss[3].x + moss[3].y), 2.0, pick < moss[3].x);

  // shoots stand tallest in the middle of a tuft, which is the whole of its shape
  var height = (0.13 + pow(dome, 0.8) * 0.3) * moss[0].x;
  // the stones have to stay cubes, or there is no triangle: moss piles up on the tops, and on the
  // sides and over the edges it stays low and hugs the stone
  let side = 1.0 - smoothstep(0.35, 0.8, n.y);
  let a = abs(p);
  let edge = smoothstep(0.62, 0.9, max(min(a.x, a.y), min(max(a.x, a.y), a.z)));
  height *= mix(1.0, moss[1].x, side) * (1.0 - 0.45 * edge);
  height *= select(select(1.0, 1.25, kind > 0.5), 0.62, kind > 1.5);
  height *= 0.84 + 0.3 * rank;

  var out = here.out * (0.12 + 0.8 * (1.0 - dome)) * moss[1].y;
  out -= n * dot(out, n);
  let wander = (hash33(vec3f(f32(i), 3.0, 1.0)) - 0.5) * 0.28 * moss[1].z;
  let bend = select(1.0, 1.9, kind > 1.5);
  let lean = normalize(n + (out + wander) * bend + vec3f(0.0, 0.3 + 0.7 * side, 0.0));

  // deep in a tuft is dark, and a shoot among taller ones is darker
  let open = (0.42 + 0.58 * pow(dome, 0.5)) * (0.5 + 0.5 * rank);

  shoots[i].root = vec4f(p, height);
  shoots[i].up = vec4f(n, rank);
  shoots[i].lean = vec4f(lean, 1.0);

  // fruit comes from the tallest shoots of the upright kinds
  let fruits = dome > 0.35 && kind < 1.5 && rank > 0.55 && hash1(i + 31337u) < 0.008 * moss[2].w && here.id > 0.35;
  shoots[i].look = vec4f(seed, kind + seed2 * 0.999 + select(0.0, 4.0, fruits), open, 0.0);

  fates[i] = vec4f(here.first + seed2 * 0.1, min(here.last + (rank - 0.5) * 0.5, 8.6), stone, select(0.0, 1.0, fruits));
}
`,ue=`// What moves, worked out on the CPU each frame. There are two of everything drawn, one for each side
// of the line down the screen: see \`sides\` in index.ts.

struct Scene {
  stones: array<vec4f, 18>, // [side * 9 + stone] where it is drawn, w distance from the eye
  lives: array<vec4f, 9>,   // x along the path, y hops since the ball landed, z its seed
  balls: array<vec4f, 2>,   // [side] where it is drawn, w distance from the eye
  ball: vec4f,              // where it really is, w radius
  shape: vec4f,             // x height, y width of the squashed ball, z 1 if it is moss, w radius of what is solid
  line: vec4f,              // x the pixel column between the sides, y pixels of margin
  sways: array<vec4f, 9>,   // how far behind its stone a shoot's tip is being left
  moss: array<vec4f, 4>,    // the panel: see \`mossData\` in index.ts
  hair: array<vec4f, 4>,    // how far a strand's tip is left behind, fast to slow, then x length, y core, z share
  rise: vec4f,              // x hops a place takes to grow
};

/** stones are layers 1 to 9: see Picture in common.wgsl */
const BALL_LAYER = 10.0;

/** where another stone really is, on the lap nearest the stone at u */
fn stoneNear(j: u32, u: f32) -> vec3f {
  let other = scene.lives[j].x;
  return onPath(other + round((u - other) / TURN) * TURN);
}

/**
 * Sun on a point of the stone at u: the other stones, and the ball. Stones are taken from where they
 * really are, because their moves are staggered. Each is tried at three places along the ray, which
 * are held at the point itself rather than dropped once they fall behind it: dropping a caster is a
 * hard edge, and it sweeps across a stone whenever another goes by close.
 */
fn sunOn(p: vec3f, u: f32, sun: vec3f, ball: vec4f) -> f32 {
  var lit = 1.0;
  for (var j = 0u; j < 9u; j++) {
    if (scene.lives[j].x == u) { continue; }
    let c = stoneNear(j, u);
    let along = dot(c - p, sun);
    for (var k = -1; k <= 1; k++) {
      let t = max(along + f32(k), 0.0);
      let d = boxDistance(p + sun * t - c, vec3f(STONE), 0.14);
      lit = min(lit, smoothstep(-0.12, 0.1 + 0.075 * t, d));
    }
  }
  let t = max(dot(ball.xyz - p, sun), 0.0);
  lit = min(lit, smoothstep(-0.1, 0.05 + 0.09 * t, length(p + sun * t - ball.xyz) - ball.w));
  return lit;
}

/** how much room a shoot's tip has before it meets another stone */
fn roomAt(p: vec3f, u: f32) -> f32 {
  var room = 9.0;
  for (var j = 0u; j < 9u; j++) {
    if (scene.lives[j].x == u) { continue; }
    room = min(room, boxDistance(p - stoneNear(j, u), vec3f(STONE), 0.14));
  }
  return room;
}

struct Patch {
  /** 1 in the middle of a clump, 0 at its rim and on the bare stone between clumps */
  dome: f32,
  /** hops after the landing that it arrives, and that it has gone */
  first: f32,
  last: f32,
  /** away from the clump's middle, and a number that belongs to the clump */
  out: vec3f,
  id: f32,
};

/**
 * Moss on a stone this small is a few separate tufts, not a coat. Everything about a place follows
 * from the tuft it is in: they rise one at a time outward from the landing, and each dies back from
 * its rim to its middle. The stone's own colour reads this too, so the stains sit under the tufts.
 */
fn patchAt(p: vec3f, seed: f32) -> Patch {
  let q = p + seed;
  let wob = (vec3f(fbm(q * 0.9, 2), fbm(q * 0.9 + 9.0, 2), fbm(q * 0.9 + 19.0, 2)) - 0.5) * 0.9;
  let many = 1.45 * scene.moss[0].y;
  let c = worley(q * many + wob);
  let middle = p + c.to / many;

  // tops are nearly covered, and the sides have gaps that let the stone show
  let cover = select(scene.moss[0].w, scene.moss[0].z, p.y > 0.7);
  let there = step(1.0 - cover, fract(c.id * 3.7));
  let dome = (1.0 - smoothstep(0.2, 0.92, c.d)) * there;

  let away = length(middle - vec3f(0.0, 1.0, 0.0));
  // nothing comes up under the ball while it is still there
  let slowly = 0.16 + (away * 0.34 + c.id * 0.16 + (1.0 - dome) * 0.3) / scene.moss[2].x;
  // or it bursts out from the blow, round the ball, and only what the ball is on has to wait for it to leave
  let bursts = max((max(away - 0.5, 0.0) * 0.1 + c.id * 0.05 + (1.0 - dome) * 0.08) / scene.moss[2].x, (1.0 - smoothstep(0.4, 0.75, away)) * 0.34);
  let first = select(99.0, select(slowly, bursts, scene.moss[3].w > 0.5), there > 0.5);
  let life = scene.moss[2].y;
  let last = mix(life * 0.58, life, fract(c.id * 11.3)) - (1.0 - dome) * scene.moss[2].z;
  return Patch(dome, first, last, -c.to / max(length(c.to), 1e-4), c.id);
}
`,os=`// A stone never changes, so all the noise that makes its surface is worked out once per vertex here.
// The mesh is dense enough that this looks the same as doing it per pixel, at a fraction of the cost.

@group(0) @binding(0) var<storage, read> positions: array<f32>;
@group(0) @binding(1) var<storage, read> normals: array<f32>;
@group(0) @binding(2) var<storage, read> owners: array<f32>;
@group(0) @binding(3) var<storage, read_write> shape: array<vec4f>; // normal, then first
@group(0) @binding(4) var<storage, read_write> tone: array<vec4f>;  // albedo, then last
@group(0) @binding(5) var<uniform> scene: Scene;

fn bump(p: vec3f, n: vec3f, scale: f32, amount: f32) -> vec3f {
  let e = 0.5 / scale;
  let c = fbm(p * scale, 3);
  let g = vec3f(fbm((p + vec3f(e, 0, 0)) * scale, 3), fbm((p + vec3f(0, e, 0)) * scale, 3), fbm((p + vec3f(0, 0, e)) * scale, 3)) - c;
  return normalize(n - (g - n * dot(g, n)) * amount / e);
}

@compute @workgroup_size(128)
fn surface(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= arrayLength(&owners)) { return; }
  let p = vec3f(positions[i * 3u], positions[i * 3u + 1u], positions[i * 3u + 2u]);
  let flat3 = vec3f(normals[i * 3u], normals[i * 3u + 1u], normals[i * 3u + 2u]);
  let seed = scene.lives[u32(owners[i] + 0.5)].z;
  let q = p + seed;

  let n = bump(q, bump(q, normalize(flat3), 5.0, 0.05), 26.0, 0.02);
  let blotch = fbm(q * 1.9 + 5.0, 4);
  var albedo = mix(vec3f(0.135, 0.125, 0.11), vec3f(0.27, 0.25, 0.215), blotch);
  // water tracks down the faces
  let streak = fbm(q * vec3f(7.0, 0.8, 7.0), 3);
  albedo *= 1.0 - 0.36 * smoothstep(0.48, 0.74, streak);

  let here = patchAt(p, seed);
  shape[i] = vec4f(n, here.first);
  tone[i] = vec4f(albedo, here.last);
}
`,as=`// The stones, the ball, and the dark behind them.

struct Side {
  index: u32,
};

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<uniform> scene: Scene;
@group(1) @binding(0) var<uniform> side: Side;

struct Solid {
  @builtin(position) clip: vec4f,
  @location(0) local: vec3f,
  @location(1) shape: vec4f,
  @location(2) tone: vec4f,
  @location(3) @interpolate(flat) stone: u32,
};

@vertex
fn solidVs(@location(0) p: vec3f, @location(1) shape: vec4f, @location(2) stone: f32, @location(3) tone: vec4f) -> Solid {
  let id = u32(stone + 0.5);
  var o: Solid;
  o.clip = frame.viewProj * vec4f(scene.stones[side.index * 9u + id].xyz + p, 1.0);
  o.local = p;
  o.shape = shape;
  o.tone = tone;
  o.stone = id;
  return o;
}

@fragment
fn solidFs(i: Solid) -> Picture {
  let life = scene.lives[i.stone];
  let p = i.local;
  let sun = frame.sun.xyz;
  let view = normalize(frame.eye.xyz);
  let n = normalize(i.shape.xyz);
  let first = i.shape.w;
  let last = i.tone.w;

  // the one thing finer than the mesh
  var albedo = i.tone.rgb * (0.8 + 0.4 * noise((p + life.z) * 70.0));

  // where moss is or has just been the stone is dark with wet, and it dries slower than the moss dies
  let moss = alive(life.y, first, last, scene.rise.x);
  let stain = alive(life.y, min(first, 90.0), min(last + 1.4, 8.95), scene.rise.x);
  albedo = mix(albedo, albedo * vec3f(0.42, 0.52, 0.3), stain * 0.8);
  albedo = mix(albedo, albedo * vec3f(0.12, 0.14, 0.08), smoothstep(0.1, 0.7, moss));

  let real = onPath(life.x) + p;
  let lit = sunOn(real, life.x, sun, scene.ball);
  let nl = max(dot(n, sun), 0.0);
  // the ball's contact: a dark spot on the stone beneath it, whatever the sun is doing
  let under = length(real - scene.ball.xyz) - scene.ball.w;
  let touch = 0.45 + 0.55 * smoothstep(0.0, 1.1, under);
  var color = albedo * sky(n, frame) * 1.3 * touch + albedo * frame.sunColor.rgb * nl * lit;
  let hv = normalize(sun + view);
  color += frame.sunColor.rgb * pow(max(dot(n, hv), 0.0), 30.0) * 0.05 * lit * (1.0 - moss);
  return Picture(vec4f(color, dot(view, -p) + 0.0001), f32(i.stone + 1u));
}

struct Round {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) real: vec3f,
};

@vertex
fn ballVs(@location(0) a: vec4f) -> Round {
  let r = scene.shape.w;
  let squash = vec3f(scene.shape.y, scene.shape.x, scene.shape.y);
  var o: Round;
  o.clip = frame.viewProj * vec4f(scene.balls[side.index].xyz + a.xyz * squash * r, 1.0);
  o.normal = normalize(a.xyz / squash);
  o.real = scene.ball.xyz + a.xyz * squash * r;
  return o;
}

@fragment
fn ballFs(i: Round) -> Picture {
  let n = normalize(i.normal);
  let view = normalize(frame.eye.xyz);
  let sun = frame.sun.xyz;
  // under the strands it is only the dark they grow out of, and they shade it like anything else
  if (scene.shape.z > 0.5) {
    let core = vec3f(0.012, 0.016, 0.007) * (0.5 + max(dot(n, sun), 0.0));
    return Picture(vec4f(core, dot(view, scene.ball.xyz - i.real) + 0.0001), BALL_LAYER);
  }
  let albedo = vec3f(0.34, 0.052, 0.014);
  let nl = max(dot(n, sun), 0.0);
  let mirror = reflect(-view, n);
  let fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(n, view), 0.0), 5.0);
  // what it stands over: moss below, the dark above
  let bounce = mix(vec3f(0.05, 0.075, 0.025), sky(n, frame), smoothstep(-0.7, 0.4, n.y));
  var color = albedo * (bounce * 1.5 + frame.sunColor.rgb * nl);
  color += mix(vec3f(0.03, 0.05, 0.02), sky(mirror, frame) * 1.3, smoothstep(-0.3, 0.5, mirror.y)) * fresnel;
  color += frame.sunColor.rgb * pow(max(dot(mirror, sun), 0.0), 300.0) * 2.5;
  // exactly zero is how the backdrop says it has nothing for the leaf-sized shading to do: that pass
  // would read the curve as bumps, and mistake the stone behind the ball for something shading it
  return Picture(vec4f(color, 0.0), 0.0);
}

struct Screen {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn skyVs(@builtin(vertex_index) i: u32) -> Screen {
  let c = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;
  var o: Screen;
  o.clip = vec4f(c, 1.0, 1.0);
  o.uv = c;
  return o;
}

@fragment
fn skyFs(i: Screen) -> Picture {
  let aspect = frame.size.x * frame.size.w;
  let at = vec2f(i.uv.x * aspect, i.uv.y);
  // behind the figure's weight, which is what it has to look centred on
  let glow = exp(-dot(at - vec2f(0.0, 0.1), at - vec2f(0.0, 0.1)) * 1.2);
  let clouds = fbm(vec3f(at * 1.6, 3.0), 4);
  let color = mix(vec3f(0.006, 0.009, 0.005), vec3f(0.03, 0.05, 0.022), glow) * (0.75 + 0.5 * clouds);
  return Picture(vec4f(color, 0.0), 0.0);
}
`,b=9,ct=3.2,rs=.94,is=.03,ls=1600,q=128,Me=4,rt=1,it=.1,Z=.32,lt=.5,he=8e3,me=[1.35,1,.72],cs=2.7,ds=13,fs=.13,us=4.8,hs=4,Oe=400,B=new R(1,1,1).normalize(),Ce=new R(-.45,.62,.64).normalize(),ee=d=>{const _=Math.floor(d/b),I=d-_*b;return[Math.min(I,3),Math.min(Math.max(I-6,0),3),Math.min(Math.max(I-3,0),3)].map(r=>(r+_*3)*ct)},ms=d=>d*d*d*(d*(d*6-15)+10),ps=[0,.11,.22],gs=.78,ln=(d,_)=>ms(Math.min(1,Math.max(0,(_-ps[d%3])/gs))),ws=async()=>{const d=document.querySelector("#stage"),_={height:1,tuft:1,tops:.95,sides:.44,sideHeight:.5115,density:.5,arrive:2.015,life:7.224,rim:0,sway:1.5,onLanding:!0,growth:.3,gold:.42,dark:.435,fruit:5.85,dew:2.0375,splay:2.5,wander:1.455,leaf:1.134,width:1,open:1,curl:0,warmth:0,saturation:1,brightness:1,glow:1,seconds:1.5,jump:2.1,blur:.4,across:.6,mossBall:!0,strand:.572,strands:1,inertia:1.07,spring:1.5,damping:.3,drag:0},I="moss-triangle",r={..._,...(()=>{try{return JSON.parse(localStorage.getItem(I)??"{}")}catch{return{}}})()},pe=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!pe)throw new Error("this needs WebGPU");const c=await pe.requestDevice({requiredLimits:{maxStorageBufferBindingSize:pe.limits.maxStorageBufferBindingSize,maxBufferSize:pe.limits.maxBufferSize,maxStorageBuffersPerShaderStage:8}});c.addEventListener("uncapturederror",e=>console.error("gpu:",e.error.message));const dt=d.getContext("webgpu"),ft=navigator.gpu.getPreferredCanvasFormat();dt.configure({device:c,format:ft,alphaMode:"opaque"});const U=(...e)=>c.createShaderModule({code:e.join(`
`)}),te=(e,n)=>c.createComputePipeline({layout:"auto",compute:{module:e,entryPoint:n}}),f=(e,n,t)=>c.createBindGroup({layout:e.getBindGroupLayout(n),entries:t.flatMap((s,o)=>s?[{binding:o,resource:s}]:[])}),h=(e,n)=>c.createBuffer({size:e,usage:n}),v=(e,n)=>{const t=h(Math.ceil(e.byteLength/4)*4,n|GPUBufferUsage.COPY_DST);return c.queue.writeBuffer(t,0,e),t},x=new Float32Array(72),P=h(288,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),y=new Float32Array(200),N=h(y.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),ut=Array.from({length:b},(e,n)=>3.1+n*7.3),ht=te(U(z,Q,ts),"distance"),qe=q*q*q*4,_e=h(qe,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),ne=h(qe,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),mt=h(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),fn=e=>{const n=e.normals,t=e.indices.filter((s,o,i)=>{const a=o-o%3;return[i[a],i[a+1],i[a+2]].some(u=>n[u*3]*B.x+n[u*3+1]*B.y+n[u*3+2]*B.z>-.3)});return{...e,indices:t}},V=[],pt=[];for(let e=0;e<b;e++){const n=new ArrayBuffer(16);new Uint32Array(n,0,1)[0]=q,new Float32Array(n,4,1)[0]=ut[e],c.queue.writeBuffer(mt,0,n);const t=c.createCommandEncoder(),s=t.beginComputePass();s.setPipeline(ht),s.setBindGroup(0,f(ht,0,[{buffer:mt},{buffer:_e}])),s.dispatchWorkgroups(q/4,q/4,q/4),s.end(),t.copyBufferToBuffer(_e,0,ne,0,qe),c.queue.submit([t.finish()]),await ne.mapAsync(GPUMapMode.READ);const o=new Float32Array(ne.getMappedRange().slice(0));ne.unmap();const i=fn(Xn(o,q));V.push(i);const{roots:a,count:u}=$n(i,ls,9,!0),p=[];for(let w=0;w<u;w++)a[w*8+4]*B.x+a[w*8+5]*B.y+a[w*8+6]*B.z>.15&&(a[w*8+3]=e,p.push(...a.subarray(w*8,w*8+8)));pt.push(new Float32Array(p))}_e.destroy(),ne.destroy();const se=(e,n)=>{const t=new n(e.reduce((o,i)=>o+i.length,0));let s=0;for(const o of e)t.set(o,s),s+=o.length;return t};let gt=0;const un=V.map(e=>{const n=e.indices.map(t=>t+gt);return gt+=e.positions.length/3,n}),wt=v(se(V.map(e=>e.positions),Float32Array),GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),hn=v(se(V.map(e=>e.normals),Float32Array),GPUBufferUsage.STORAGE),ge=se(V.map((e,n)=>new Float32Array(e.positions.length/3).fill(n)),Float32Array),bt=v(ge,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),vt=h(ge.length*16,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),yt=h(ge.length*16,GPUBufferUsage.VERTEX|GPUBufferUsage.STORAGE),Ne=se(un,Uint32Array),mn=v(Ne,GPUBufferUsage.INDEX),xt=se(pt,Float32Array),S=xt.length/8,pn=v(xt,GPUBufferUsage.STORAGE),oe="rgba16float",De="r16float",gn={count:Me},wn={format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"},T=(e,n)=>({arrayStride:n*4,attributes:[{shaderLocation:e,offset:0,format:n===1?"float32":`float32x${n}`}]}),Fe=U(z,Q,ue,as),D=(e,n,t,s,o={})=>c.createRenderPipeline({layout:"auto",vertex:{module:e,entryPoint:n,buffers:s},fragment:{module:e,entryPoint:t,targets:[{format:oe},{format:De}]},primitive:{topology:"triangle-list"},depthStencil:wn,multisample:gn,...o}),Pt=D(Fe,"skyVs","skyFs",[],{depthStencil:{format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"}}),Le=D(Fe,"solidVs","solidFs",[T(0,3),T(1,4),T(2,1),T(3,4)]),Ie=D(Fe,"ballVs","ballFs",[T(0,4)],{primitive:{topology:"triangle-list",cullMode:"back"}}),Ve=U(z,fe,`const LEAF = ${us};
const CROWN = ${hs};
const LOCAL_DEPTH = true;
const VARY = 0.7;
const SHRINK = 0.3;`,rn),je=D(Ve,"vs","fs",[T(0,4)]),We=D(Ve,"dropVs","dropFs",[T(0,4)],{primitive:{topology:"triangle-list",cullMode:"back"}}),He=D(Ve,"fruitVs","fruitFs",[T(0,4)]),Bt=te(U(z,fe,Q,ue,ss),"plan"),Ut=te(U(z,Q,ue,os),"surface"),St=te(U(z,fe,Q,ue,ns),"cull"),kt=te(U(z,fe,Q,ue,es),"ball"),bn=U(z,fe,`const LEAF = ${cs};
const CROWN = ${ds};
const LOCAL_DEPTH = true;
const VARY = 0.7;
const SHRINK = 0.3;`,rn),Ye=D(bn,"vs","fs",[T(0,4)]),At=(e,n)=>c.createRenderPipeline({layout:"auto",vertex:{module:e,entryPoint:"vs"},fragment:{module:e,entryPoint:"fs",targets:[{format:n}]},primitive:{topology:"triangle-list"}}),zt=At(U(z,`const SHADE = 3.0;
@group(0) @binding(2) var layers: texture_2d<f32>;
fn layerAt(at: vec2i) -> f32 { return textureLoad(layers, at, 0).r; }`,Qn),oe),Tt=At(U(z,Zn),ft),vn=c.createSampler({magFilter:"linear",minFilter:"linear"}),F=on({leaves:18,rows:2,widen:1,stem:!1}),ae=an(10,14),Xe=Jn(),$e=an(40,56),yn=new Float32Array([...F.vertices,...ae.vertices,...Xe.vertices]),xn=new Uint32Array([...F.indices,...ae.indices,...Xe.indices]),Pn=v(yn,GPUBufferUsage.VERTEX),Bn=v(xn,GPUBufferUsage.INDEX),we=on({leaves:30,rows:2,widen:1,stem:!1}),Un=v(we.vertices,GPUBufferUsage.VERTEX),Sn=v(we.indices,GPUBufferUsage.INDEX),kn=v($e.vertices,GPUBufferUsage.VERTEX),An=v($e.indices,GPUBufferUsage.INDEX),re=(e,n,t)=>[e.indices.length,0,n,t,0],Et=re(F,0,0),Gt=re(ae,F.indices.length,F.vertices.length/4),Rt=re(Xe,F.indices.length+ae.indices.length,(F.vertices.length+ae.vertices.length)/4),be=new Uint32Array([...Et,...Et,...Gt,...Gt,...Rt,...Rt]),j=h(be.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC),M=GPUBufferUsage.STORAGE,Mt=h(S*64,M),Ot=h(S*16,M),ve=h(S*2*64,M),ye=h(S*2*8,M),xe=h(S*6*4,M),Ct=new Uint32Array([...re(we,0,0),...re(we,0,0)]),Je=h(Ct.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST),qt=h(he*2*64,M),_t=h(he*2*8,M),Nt=h(he*2*4,M),zn=f(kt,0,[{buffer:P},{buffer:Je},{buffer:Nt},{buffer:qt},{buffer:_t},{buffer:N}]),Tn=f(Ye,0,[{buffer:P},{buffer:qt},{buffer:Nt},{buffer:_t}]),En=[0,he].map(e=>f(Ye,1,[{buffer:v(new Uint32Array([e,0,0,0]),GPUBufferUsage.UNIFORM)}])),Gn=f(St,0,[{buffer:P},{buffer:Mt},{buffer:Ot},{buffer:j},{buffer:xe},{buffer:ve},{buffer:ye},{buffer:N}]),Rn=f(je,0,[{buffer:P},{buffer:ve},{buffer:xe},{buffer:ye}]),Mn=f(We,0,[{buffer:P},{buffer:ve},{buffer:xe},{buffer:ye}]),On=f(He,0,[{buffer:P},{buffer:ve},{buffer:xe},{buffer:ye}]),Ke=[0,1,2,3,4,5].map(e=>v(new Uint32Array([e*S,0,0,0]),GPUBufferUsage.UNIFORM)),Cn=[0,1].map(e=>f(je,1,[{buffer:Ke[e]}])),qn=[2,3].map(e=>f(We,1,[{buffer:Ke[e]}])),_n=[4,5].map(e=>f(He,1,[{buffer:Ke[e]}])),Dt=[0,1].map(e=>v(new Uint32Array([e,0,0,0]),GPUBufferUsage.UNIFORM)),Nn=Dt.map(e=>f(Le,1,[{buffer:e}])),Dn=Dt.map(e=>f(Ie,1,[{buffer:e}])),Fn=f(Le,0,[{buffer:P},{buffer:N}]),Ln=f(Ie,0,[{buffer:P},{buffer:N}]),In=f(Pt,0,[{buffer:P}]),Ft=[0,3,6].map(e=>new R(...ee(e))),Lt=Ft.reduce((e,n)=>e.add(n),new R).multiplyScalar(1/3),Pe=new R(0,1,0).addScaledVector(B,-B.y).normalize(),W=new R().crossVectors(Pe,B).normalize(),It=Ft.map(e=>e.dot(W)),Vn=Lt.clone().addScaledVector(W,(Math.max(...It)+Math.min(...It))/2-Lt.dot(W)).addScaledVector(Pe,.4),Be=new R,m={w:1,h:1,tall:1},k={ratio:2,frames:0,ms:16};let Ue=new at,Qe,Se,Ze,ke,Ae,et,Vt,jt;const Wt=()=>{Be.copy(Vn).addScaledVector(W,-r.across).addScaledVector(B,Oe);const e=new at().makeBasis(W,Pe,B).setPosition(Be).invert(),n=m.tall/2,t=n*(m.w/m.h);Ue=new at().set(1/t,0,0,0,0,1/n,0,0,0,0,-1/(Oe*1.5),-1/6,0,0,0,1).multiply(e)},tt=()=>{const e=Math.min(devicePixelRatio,k.ratio,Math.sqrt(52e5/(d.clientWidth*d.clientHeight))),n=Math.max(2,Math.floor(d.clientWidth*e)),t=Math.max(2,Math.floor(d.clientHeight*e));m.w=d.width=n,m.h=d.height=t,m.tall=Math.max(14,14/(n/t)),Wt();for(const o of[Qe,Se,Ze,ke,Ae,et])o?.destroy();const s=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING;Qe=c.createTexture({size:[n,t],format:oe,sampleCount:Me,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Se=c.createTexture({size:[n,t],format:oe,usage:s}),Ze=c.createTexture({size:[n,t],format:De,sampleCount:Me,usage:GPUTextureUsage.RENDER_ATTACHMENT}),ke=c.createTexture({size:[n,t],format:De,usage:s}),Ae=c.createTexture({size:[n,t],format:oe,usage:s}),et=c.createTexture({size:[n,t],format:"depth32float",sampleCount:Me,usage:GPUTextureUsage.RENDER_ATTACHMENT}),Vt=f(zt,0,[{buffer:P},Se.createView(),ke.createView()]),jt=f(Tt,0,[{buffer:P},Ae.createView(),vn])};addEventListener("resize",tt),tt();const nt=3*ct;let Ht=0;const st=()=>{const e=new R(...ee(1.5)).applyMatrix4(Ue);return Math.round((e.x*.5+.5)*m.w)+Ht},ot=e=>Be.distanceTo(new R(...e));let O=0,Yt=!1;const Xt=e=>-.11*Math.exp(-e*5)*Math.sin(Math.min(e/.42,1)*Math.PI),$t=(e,n)=>{const t=n/r.seconds,s=Math.floor(t),o=((e+s)%b+b)%b;return o+ln(o,t-s)},ze=.33,jn=()=>r.mossBall?ze+r.strand*.3:lt,ie=e=>{const t=((e/r.seconds-it)%1+1)%1,s=ee(rt),o=g=>ln(rt,g+it)*ct,i=Xt(t);let a,u,p;if(t<Z)a=o(t),u=0,p=1.14-.36*Math.sin(t/Z*Math.PI);else{const g=(t-Z)/(1-Z);a=o(Z)*(1-g),u=4*r.jump*g*(1-g),p=1+.14*(1-2*g)**2}r.mossBall&&(p=1+(p-1)*.4);const w=rs+is+i;return{real:[s[0]+a,s[1]+w+jn()*p+u,s[2]],tall:p}},Jt=e=>{const n=r.spring*2*Math.PI,t=r.damping,s=512,o=Math.min(5/(t*n*me[2]),3)/s,i=ie(e).real,a=me.map(()=>[0,0,0]),u=me.map(()=>0);let p=ie(e+o*.5).real;for(let g=0;g<s;g++){const E=(g+.5)*o,C=ie(e-E).real,G=p.map((J,K)=>(J-C[K])/o),$=r.drag*.06*Math.hypot(...G);p=C,me.forEach((J,K)=>{const nn=n*J,sn=Math.exp(-t*nn*E)*Math.sin(nn*Math.sqrt(1-t*t)*E);u[K]+=sn;for(let de=0;de<3;de++)a[K][de]+=(r.inertia*C[de]-$*G[de])*sn})}const w=8*r.jump/((1-Z)*r.seconds)**2;return me.map((g,E)=>{const C=w/(n*g)**2;return i.map((G,$)=>a[E][$]/u[E]-r.inertia*(G+($===1?C:0)))})},Kt=e=>{const n=e/r.seconds;for(let a=0;a<b;a++){const u=$t(a,e);let p=$t(a,e-fs);p>u+b/2&&(p-=b);const w=ee(p),g=ee(u);y.set([w[0]-g[0],w[1]-g[1],w[2]-g[2],0],(32+a)*4);const E=((a+n-it-rt)%b+b)%b,C=ee(u);C[1]+=Xt(E);for(let G=0;G<2;G++){const $=G===0&&u<3?nt:0,J=C.map(K=>K+$);y.set([...J,ot(J)],(G*b+a)*4)}y.set([u,E,ut[a],0],(18+a)*4)}const{real:t,tall:s}=ie(e);y.set([...t.map(a=>a+nt),ot(t.map(a=>a+nt))],108),y.set([...t,ot(t)],112);const o=r.mossBall;y.set([...t,o?ze+r.strand*.5:lt],116),y.set([s,1/Math.sqrt(s),o?1:0,o?ze:lt],120),o&&(Jt(e).forEach((u,p)=>y.set([...u,0],(45+p)*4)),y.set([r.strand,ze,r.strands,0],192)),y.set([st(),m.h*.012,0,0],124);const i=r;y.set([i.height,i.tuft,i.tops,i.sides,i.sideHeight,i.splay,i.wander,i.density,i.arrive,i.life,i.rim,i.fruit,i.gold,i.dark,i.sway,i.onLanding?1:0],164),y.set([(i.onLanding?.2:.42)/i.growth,0,0,0],196),c.queue.writeBuffer(N,0,y)},Qt=()=>{x.set(Ue.elements,0),x.set(Ue.clone().invert().elements,16),x.set([...Be.toArray(),Yt?0:O%1e3],32),x.set([...Ce.toArray(),m.h/m.tall*Oe],36),x.set([3,2.5,1.75,S],40),x.set([.32,.36,.32,Oe],44),x.set([.07,.08,.055,r.blur],48),x.set([m.w,m.h,1/m.w,1/m.h],52),x.set([Ce.dot(W),-Ce.dot(Pe),Ce.dot(B)*-1,r.dew],56),x.set([r.leaf,r.width,r.open,r.curl],60),x.set([r.warmth,r.saturation,r.brightness,r.glow],64),c.queue.writeBuffer(P,0,x)},Wn=f(Bt,0,[null,{buffer:pn},{buffer:Mt},{buffer:Ot},{buffer:N}]),Hn=f(Ut,0,[{buffer:wt},{buffer:hn},{buffer:bt},{buffer:vt},{buffer:yt},{buffer:N}]),Zt=()=>{Qt(),Kt(O);const e=c.createCommandEncoder(),n=e.beginComputePass();n.setPipeline(Bt),n.setBindGroup(0,Wn),n.dispatchWorkgroups(Math.ceil(S/128)),n.setPipeline(Ut),n.setBindGroup(0,Hn),n.dispatchWorkgroups(Math.ceil(ge.length/128)),n.end(),c.queue.submit([e.finish()])};Zt();const Te=()=>{Qt(),Kt(O),c.queue.writeBuffer(j,0,be),c.queue.writeBuffer(Je,0,Ct);const e=c.createCommandEncoder(),n=e.beginComputePass();n.setPipeline(St),n.setBindGroup(0,Gn),n.dispatchWorkgroups(Math.ceil(S/128)),r.mossBall&&(n.setPipeline(kt),n.setBindGroup(0,zn),n.dispatchWorkgroups(Math.ceil(he/64))),n.end();const t=e.beginRenderPass({colorAttachments:[{view:Qe.createView(),resolveTarget:Se.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"discard"},{view:Ze.createView(),resolveTarget:ke.createView(),clearValue:[0,0,0,0],loadOp:"clear",storeOp:"discard"}],depthStencilAttachment:{view:et.createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"discard"}});t.setPipeline(Pt),t.setBindGroup(0,In),t.draw(3);const s=Math.min(m.w,Math.max(0,st()));for(let a=0;a<2;a++)a===0?t.setScissorRect(0,0,s,m.h):t.setScissorRect(s,0,m.w-s,m.h),t.setPipeline(Le),t.setBindGroup(0,Fn),t.setBindGroup(1,Nn[a]),t.setVertexBuffer(0,wt),t.setVertexBuffer(1,vt),t.setVertexBuffer(2,bt),t.setVertexBuffer(3,yt),t.setIndexBuffer(mn,"uint32"),t.drawIndexed(Ne.length),t.setPipeline(Ie),t.setBindGroup(0,Ln),t.setBindGroup(1,Dn[a]),t.setVertexBuffer(0,kn),t.setIndexBuffer(An,"uint32"),t.drawIndexed($e.indices.length),t.setPipeline(je),t.setBindGroup(0,Rn),t.setBindGroup(1,Cn[a]),t.setVertexBuffer(0,Pn),t.setIndexBuffer(Bn,"uint32"),t.drawIndexedIndirect(j,a*20),t.setPipeline(We),t.setBindGroup(0,Mn),t.setBindGroup(1,qn[a]),t.drawIndexedIndirect(j,(2+a)*20),t.setPipeline(He),t.setBindGroup(0,On),t.setBindGroup(1,_n[a]),t.drawIndexedIndirect(j,(4+a)*20),r.mossBall&&(t.setPipeline(Ye),t.setBindGroup(0,Tn),t.setBindGroup(1,En[a]),t.setVertexBuffer(0,Un),t.setIndexBuffer(Sn,"uint32"),t.drawIndexedIndirect(Je,a*20));t.end();const o=e.beginRenderPass({colorAttachments:[{view:Ae.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});o.setPipeline(zt),o.setBindGroup(0,Vt),o.draw(3),o.end();const i=e.beginRenderPass({colorAttachments:[{view:dt.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});i.setPipeline(Tt),i.setBindGroup(0,jt),i.draw(3),i.end(),c.queue.submit([e.finish()])};let le=!0,en=performance.now();const tn=e=>{const n=e-en,t=Math.min(.25,n/1e3);en=e,le&&(n<200&&(k.ms+=(n-k.ms)*.03),++k.frames>120&&k.ms>26&&k.ratio>1&&(k.frames=0,k.ratio=Math.max(1,Math.min(k.ratio,m.h/d.clientHeight)-.25),tt()),O=(O+t)%(r.seconds*b),Te()),requestAnimationFrame(tn)};O=r.seconds*.5,requestAnimationFrame(tn);const A=new Kn({title:"moss"});new URLSearchParams(location.search).has("panel")||A.close();const ce=()=>{Wt(),Zt();try{localStorage.setItem(I,JSON.stringify(r))}catch{}},l=(e,n,t,s,o)=>e.add(r,n,t,s,(s-t)/200).name(o).listen().onChange(ce),H=A.addFolder("growth");l(H,"height",.3,2.5,"height"),l(H,"tuft",.5,2.5,"tufts, big to small"),l(H,"density",.1,1,"density"),l(H,"tops",0,1,"cover on tops"),l(H,"sides",0,1,"cover on sides"),l(H,"sideHeight",.1,1.2,"height on sides");const Y=A.addFolder("life");Y.add(r,"onLanding").name("starts on landing").listen().onChange(ce),l(Y,"growth",.3,3,"grows, slow to fast"),l(Y,"arrive",.4,3,"spreads over a stone"),l(Y,"life",3,8.6,"lasts, in hops"),l(Y,"rim",0,3,"rim dies early"),l(Y,"sway",0,1.5,"sway");const X=A.addFolder("shoots");l(X,"splay",0,2.5,"splay out of a tuft"),l(X,"wander",0,3,"untidiness"),l(X,"gold",0,1,"gold kind"),l(X,"dark",0,1,"dark kind"),l(X,"fruit",0,6,"spore stalks"),l(X,"dew",0,2.5,"dew");const Ee=A.addFolder("leaves").close();l(Ee,"leaf",.4,2.2,"size"),l(Ee,"width",.4,2.5,"width"),l(Ee,"open",.3,1.5,"open, tight to wide"),l(Ee,"curl",-.6,1,"curl");const Ge=A.addFolder("colour").close();l(Ge,"warmth",-.5,.5,"cool to warm"),l(Ge,"saturation",0,2,"saturation"),l(Ge,"brightness",.3,2,"brightness"),l(Ge,"glow",0,3,"sun through leaves");const L=A.addFolder("moss ball");L.add(r,"mossBall").name("moss ball").listen().onChange(ce),l(L,"strand",.2,1.3,"strand length"),l(L,"strands",.2,1,"strands"),l(L,"inertia",0,2,"inertia"),l(L,"spring",.6,3.5,"spring, loose to stiff"),l(L,"damping",.1,.9,"damping"),l(L,"drag",0,2,"air drag");const Re=A.addFolder("scene");l(Re,"seconds",.8,3,"seconds a hop"),l(Re,"jump",.6,3.5,"jump"),l(Re,"blur",0,3,"blur"),l(Re,"across",-.5,1.5,"figure, left to right"),A.add({reset:()=>(Object.assign(r,_),ce())},"reset"),A.add({copy:()=>{const e=JSON.stringify(r,null,2);console.log(e),navigator.clipboard?.writeText(e)}},"copy").name("copy settings");const Yn={settings:r,changed:ce,bounds:()=>V.map(e=>{const n=[9,9,9],t=[-9,-9,-9];return e.positions.forEach((s,o)=>{n[o%3]=Math.min(n[o%3],s),t[o%3]=Math.max(t[o%3],s)}),[...n,...t].map(s=>+s.toFixed(3))}),quality:k,nudge:e=>Ht=e,strands:Jt,ballAt:ie,line:st,loop:()=>r.seconds*b,pause:()=>le=!1,resume:()=>le=!0,async at(e){le=!1,O=e;for(let n=0;n<2;n++)Te(),await c.queue.onSubmittedWorkDone()},copy(e,n){le=!1,Yt=!0,O=e,Te(),n.drawImage(d,0,0,n.canvas.width,n.canvas.height)},async time(e=20){const n=performance.now();for(let t=0;t<e;t++)Te(),await c.queue.onSubmittedWorkDone();return(performance.now()-n)/e},async counts(){const e=h(be.byteLength,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST),n=c.createCommandEncoder();n.copyBufferToBuffer(j,0,e,0,be.byteLength),c.queue.submit([n.finish()]),await e.mapAsync(GPUMapMode.READ);const t=new Uint32Array(e.getMappedRange().slice(0));return e.destroy(),{shoots:S,solid:Ne.length/3,drawn:[t[1],t[6],t[11],t[16],t[21],t[26]],tris:[0,1,2,3,4,5].reduce((s,o)=>s+t[o*5+1]*t[o*5]/3,0)}}};window.__triangle=Yn},cn=document.querySelector("#loading");ws().then(()=>cn.remove()).catch(d=>{console.error(d),cn.textContent=String(d.message??d)});
