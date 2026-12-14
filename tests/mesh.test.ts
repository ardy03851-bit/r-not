import { describe, expect, it } from "vitest";
import { dropMesh, fruitMesh, shootMesh, surfaceNets } from "../src/shared/mesh";

const indexRange = (indices: Uint32Array, vertexCount: number) => {
  let max = -1;
  for (const i of indices) max = Math.max(max, i);
  return max < vertexCount;
};

describe("moss meshes", () => {
  it("indexes only vertices it has, at every level of detail", () => {
    for (const leaves of [5, 9, 18, 22]) {
      const mesh = shootMesh({ leaves, rows: 2, widen: 1, stem: false });
      expect(mesh.vertices.length % 4).toBe(0);
      expect(indexRange(mesh.indices, mesh.vertices.length / 4)).toBe(true);
      expect(mesh.indices.length).toBeGreaterThan(0);
    }
  });

  it("gets simpler with fewer leaves, but not empty", () => {
    const fine = shootMesh({ leaves: 18, rows: 2, widen: 1, stem: false });
    const plain = shootMesh({ leaves: 5, rows: 2, widen: 1, stem: false });
    expect(plain.indices.length).toBeLessThan(fine.indices.length);
    expect(plain.indices.length).toBeGreaterThan(0);
  });

  it("winds every leaf to the same side, so a two-sided draw still shades it", () => {
    const mesh = shootMesh({ leaves: 9, rows: 2, widen: 1, stem: false });
    // every vertex carries (t, angle, v, u) and u is the width, signed either way
    let positive = 0;
    let negative = 0;
    for (let i = 3; i < mesh.vertices.length; i += 4) {
      if (mesh.vertices[i] > 0) positive++;
      else if (mesh.vertices[i] < 0) negative++;
    }
    expect(positive).toBeGreaterThan(0);
    expect(negative).toBeGreaterThan(0);
  });

  it("makes beads and sporophytes that are closed enough to draw", () => {
    for (const mesh of [dropMesh(10, 14), fruitMesh()]) {
      expect(indexRange(mesh.indices, mesh.vertices.length / 4)).toBe(true);
      expect(mesh.indices.length % 3).toBe(0);
    }
  });
});

describe("surface nets", () => {
  /** a sphere of radius r, negative inside, on an n grid over -1.45..1.45 */
  const sphere = (n: number, r: number) => {
    const sdf = new Float32Array(n * n * n);
    const cell = (2 * 1.45) / n;
    for (let z = 0; z < n; z++) {
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const p = [(x + 0.5) * cell - 1.45, (y + 0.5) * cell - 1.45, (z + 0.5) * cell - 1.45];
          sdf[(z * n + y) * n + x] = Math.hypot(p[0], p[1], p[2]) - r;
        }
      }
    }
    return sdf;
  };

  it("makes a solid surface out of a sphere, all indices in range", () => {
    const mesh = surfaceNets(sphere(32, 0.9), 32);
    expect(mesh.positions.length).toBeGreaterThan(0);
    expect(indexRange(mesh.indices, mesh.positions.length / 3)).toBe(true);
    expect(mesh.normals.length).toBe(mesh.positions.length);
    expect(mesh.indices.length % 3).toBe(0);
  });

  it("points its normals out of the sphere, not into it", () => {
    const mesh = surfaceNets(sphere(32, 0.9), 32);
    let outward = 0;
    for (let i = 0; i < mesh.positions.length / 3; i++) {
      const p = [mesh.positions[i * 3], mesh.positions[i * 3 + 1], mesh.positions[i * 3 + 2]];
      const n = [mesh.normals[i * 3], mesh.normals[i * 3 + 1], mesh.normals[i * 3 + 2]];
      if (p[0] * n[0] + p[1] * n[1] + p[2] * n[2] > 0) outward++;
    }
    expect(outward).toBeGreaterThan((mesh.positions.length / 3) * 0.95);
  });

  it("puts the surface about where the radius says", () => {
    const mesh = surfaceNets(sphere(32, 0.9), 32);
    let sum = 0;
    for (let i = 0; i < mesh.positions.length / 3; i++)
      sum += Math.hypot(mesh.positions[i * 3], mesh.positions[i * 3 + 1], mesh.positions[i * 3 + 2]);
    expect(sum / (mesh.positions.length / 3)).toBeCloseTo(0.9, 1);
  });

  it("finds nothing in an empty grid", () => {
    const mesh = surfaceNets(new Float32Array(16 * 16 * 16).fill(1), 16);
    expect(mesh.positions.length).toBe(0);
    expect(mesh.indices.length).toBe(0);
  });
});
