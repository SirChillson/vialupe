import {
  DataTexture,
  RepeatWrapping,
  LinearMipmapLinearFilter,
  LinearFilter,
  Color,
  Float32BufferAttribute,
} from "three";
import {
  dice,
  V,
  faces,
  sin,
  cos,
  tau,
  clamp,
  group,
  batch,
} from "../shapes.mjs";
export const tint = (c, f = 1) => new Color(c).multiplyScalar(f);
export const dye = (a, b, t) => new Color(a).lerp(new Color(b), t);
export const leather = "#773e20",
  dark = "#472519",
  brass = "#d69236",
  light = "#ffd577",
  seam = "#b8804b";
// The weave is anchored to undeformed cloth. Mipmaps let it disappear naturally
// at game distance. Skin and hair get a finer, less regular grain.
const finishes = new Map();
function surface(mesh, cloth) {
  if (!finishes.has(cloth)) {
    const rand = dice(4831),
      pixels = new Uint8Array(128 * 128 * 4);
    for (let i = 0; i < 128 * 128; i++) {
      const weave = cloth ? 14 * ((i + (i >> 7)) % 2) + 7 * ((i >> 7) % 3) : 0;
      const n = 255 - weave - rand() * (cloth ? 56 : 39);
      pixels.set([n, n, n, 255], 4 * i);
    }
    const map = new DataTexture(pixels, 128, 128);
    map.wrapS = map.wrapT = RepeatWrapping;
    map.generateMipmaps = true;
    map.minFilter = LinearMipmapLinearFilter;
    map.magFilter = LinearFilter;
    map.needsUpdate = true;
    const material = mesh.material.clone();
    material.map = map;
    material.color.multiplyScalar(1.025);
    finishes.set(cloth, material);
  }
  mesh.material = finishes.get(cloth);
  const pos = mesh.geometry.attributes.position,
    uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const scale = cloth ? 2.77 : 4.53;
    uv[2 * i] = scale * (pos.getX(i) + pos.getZ(i) * 0.74);
    uv[2 * i + 1] = scale * (pos.getY(i) - pos.getZ(i) * 0.33);
  }
  mesh.geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
}
export function finish(parent, name, build) {
  const g = group(parent);
  g.name = name;
  build(g);
  batch(g);
  surface(
    g.children[0],
    ["linen", "bordered", "apron", "Scarf ends", "Tunic hem"].includes(name),
  );
  return g;
}
// Each sculpt is a stack of arbitrary cross sections. The fourth coordinate
// is a local tint used for the shading inside folds, sockets and seams.
export function loft(g, c, rings, { closed = true, cap = closed } = {}) {
  const points = [],
    pts = [],
    rgb = [],
    base = tint(c),
    n = rings[0].length;
  const tri = (...corners) => {
    for (const p of corners) {
      points.push(p);
      pts.push([p[0], p[1], p[2]]);
      const k = p[3] ?? 1;
      rgb.push(base.r * k, base.g * k, base.b * k);
    }
  };
  for (let i = 1; i < rings.length; i++) {
    const a = rings[i - 1],
      b = rings[i];
    for (let j = 0; j < (closed ? n : n - 1); j++) {
      const k = (j + 1) % n;
      if ((i + j) % 2) {
        tri(a[j], a[k], b[j]);
        tri(a[k], b[k], b[j]);
      } else {
        tri(a[j], a[k], b[k]);
        tri(a[j], b[k], b[j]);
      }
      if (cap && j > 0 && k) {
        if (i === 1) tri(a[0], a[k], a[j]);
        if (i === rings.length - 1) tri(b[0], b[j], b[k]);
      }
    }
  }
  const obj = faces(g, c, pts);
  // Soften the highlight across adjacent faces without rounding creased edges.
  // Ring points are shared by identity, including at the seam.
  const normals = obj.geometry.attributes.normal,
    sums = new Map(),
    tmp = V();
  for (let j = 0; j < points.length; j++) {
    const p = points[j];
    if (!sums.has(p)) sums.set(p, V());
    sums.get(p).add(tmp.fromBufferAttribute(normals, j));
  }
  for (const v of sums.values()) v.normalize();
  for (let j = 0; j < points.length; j++) {
    const v = sums.get(points[j]);
    tmp.fromBufferAttribute(normals, j);
    if (tmp.dot(v) > 0.46) tmp.lerp(v, closed ? 0.265 : 0.155).normalize();
    normals.setXYZ(j, tmp.x, tmp.y, tmp.z);
  }
  obj.geometry.setAttribute("color", new Float32BufferAttribute(rgb, 3));
  return obj;
}
export function section(g, c, rows, n = 12, warp = null, cap = true) {
  return loft(
    g,
    c,
    rows.map(([y, w, d = w, x = 0, z = 0, k = 1], j) =>
      Array.from({ length: n }, (_, i) => {
        const t = (tau * i) / n,
          p = [x + w * sin(t), y, z + d * cos(t), k];
        return warp ? warp(p, t, j, i) : p;
      }),
    ),
    { cap },
  );
}
// Parallel-transported sections for sculpted locks, straps and fingers.
// Radius at each point can vary independently in width and thickness.
export function sweep(g, c, points, n = 7, axis = [0, 0, 1]) {
  let ref = V(...axis);
  const nodes = points.map((p) => V(p[0], p[1], p[2]));
  const rows = points.map(([x, y, z, r, h = r, k = 1], j) => {
    const dir = nodes[Math.min(j + 1, nodes.length - 1)]
      .clone()
      .sub(nodes[Math.max(j - 1, 0)])
      .normalize();
    if (Math.abs(dir.dot(ref)) > 0.998)
      ref = Math.abs(dir.x) < 0.8 ? V(1, 0, 0) : V(0, 1, 0);
    const w = dir.clone().cross(ref).normalize();
    ref = w.clone().cross(dir).normalize();
    return Array.from({ length: n }, (_, i) => {
      const a = (tau * (i + 0.5)) / n,
        p = nodes[j]
          .clone()
          .addScaledVector(w, r * sin(a))
          .addScaledVector(ref, h * cos(a));
      return [...p.toArray(), k * (0.94 + 0.06 * cos(a))];
    });
  });
  return loft(g, c, rows);
}
export function ribbon(g, c, path) {
  return loft(g, c, path, { closed: false });
}
export const sat = (x) => clamp(x, 0, 1);
