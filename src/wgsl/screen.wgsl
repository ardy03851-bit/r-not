// Two triangles over the whole screen, for the passes that work on the picture itself.
// A pass that reads `screen.uv` needs this file: the leaf shading and the lens both do, and
// they are the whole of what runs on a tablet at low.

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
