import { flutterBatch } from "./wind.mjs";
import * as T from "three";
export const pi = Math.PI,
  tau = pi * 2,
  sin = Math.sin,
  cos = Math.cos,
  V = (...args) => new T.Vector3(...args);
export const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
export function dice(seed = 92) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export function group(parent, x = 0, y = 0, z = 0, yaw = 0) {
  const g = new T.Group();
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  parent?.add(g);
  return g;
}
const skin = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.91,
  side: T.DoubleSide,
});
const cube = new T.BoxGeometry().toNonIndexed(),
  ico = new T.IcosahedronGeometry(1, 0),
  sphere = new T.IcosahedronGeometry(1, 1);
export function mesh(g, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat);
  g.add(m);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
function piece(g, c, geo, x, y, z, w = 1, h = 1, d = 1) {
  const m = mesh(g, geo, skin, x, y, z);
  m.scale.set(w, h, d);
  m.userData.pigment = new T.Color(c);
  return m;
}
export const box = (g, c, x, y, z, w, h, d) =>
  piece(g, c, cube, x, y, z, w, h, d);
export const egg = (g, c, x, y, z, w, h = w, d = w, fine = false) =>
  piece(g, c, fine ? sphere : ico, x, y, z, w, h, d);
export function faces(g, c, points) {
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points.flat(), 3));
  geo.computeVertexNormals();
  return piece(g, c, geo, 0, 0, 0);
}
// Ring entries are height, radii, center offsets and optional angular twist.
export function profile(g, c, rings, n = 10, start = pi / n) {
  const pts = [];
  const layers = rings.map(([y, w, d = w, x = 0, z = 0, t = 0]) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * tau) / n + start + t;
      return [x + w * sin(a), y, z + d * cos(a)];
    }),
  );
  for (let j = 1; j < layers.length; j++) {
    const l = layers[j - 1],
      u = layers[j];
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n;
      pts.push(l[i], l[k], u[i], u[i], l[k], u[k]);
      if (j === 1 && i && k) pts.push(l[0], l[k], l[i]);
      if (j === layers.length - 1 && i && k) pts.push(u[0], u[i], u[k]);
    }
  }
  return faces(g, c, pts);
}
export function cylinder(g, c, x, y, z, r, h, top = r, n = 12) {
  const m = profile(
    g,
    c,
    [
      [-h / 2, r],
      [h / 2, top],
    ],
    n,
  );
  m.position.set(x, y, z);
  return m;
}
export function rod(g, c, a, b, r, s = r, n = 7) {
  let A = V(...a),
    B = V(...b),
    p = A.clone().lerp(B, 0.5);
  const m = cylinder(g, c, p.x, p.y, p.z, r, A.distanceTo(B), s, n);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), B.sub(A).normalize());
  return m;
}
export function line(g, c, path, r, s = r, n = 7) {
  for (let i = 1; i < path.length; i++)
    rod(
      g,
      c,
      path[i - 1],
      path[i],
      r + ((s - r) * (i - 1)) / (path.length - 1),
      r + ((s - r) * i) / (path.length - 1),
      n,
    );
}
// Collapse static hierarchies, keeping movable joints separate. Local-space
// transforms keep the same mesh suitable for a dock or a moving vessel.
export function batch(g) {
  // Bake directly into the final buffers. Large stands of trees and
  // tiled roofs no longer require three expanding JS arrays plus a copy.
  let count = 0;
  const parts = [];
  g.traverse((o) => {
    if (!o.isMesh) return;
    parts.push(o);
    count += o.geometry.attributes.position.count;
  });
  const wind = parts.some(
    (o) => o.userData.wind || o.geometry.attributes.freeEdge,
  )
    ? new Float32Array(count)
    : null;
  const p = new Float32Array(count * 3),
    norm = new Float32Array(count * 3),
    colors = new Float32Array(count * 3);
  const v = V(),
    mx = new T.Matrix4(),
    nm = new T.Matrix3();
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert();
  let offset = 0;
  for (const o of parts) {
    mx.multiplyMatrices(inv, o.matrixWorld);
    nm.getNormalMatrix(mx);
    const { position, normal, color } = o.geometry.attributes,
      c = o.userData.pigment;
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(mx);
      v.toArray(p, offset);
      if (wind)
        wind[offset / 3] =
          o.userData.wind?.(v) ?? o.geometry.attributes.freeEdge?.getX(i) ?? 0;
      v.fromBufferAttribute(normal, i)
        .applyNormalMatrix(nm)
        .toArray(norm, offset);
      if (color) v.fromBufferAttribute(color, i).toArray(colors, offset);
      else c.toArray(colors, offset);
      offset += 3;
    }
  }
  g.clear();
  if (count) {
    const geo = new T.BufferGeometry();
    for (const [key, data] of Object.entries({
      position: p,
      normal: norm,
      color: colors,
    }))
      geo.setAttribute(key, new T.BufferAttribute(data, 3));
    const merged = mesh(g, geo, skin);
    if (wind) flutterBatch(merged, wind);
  }
  return g;
}
let contact;
export function shadow(parent, x, y, z, w, d = w) {
  if (!contact) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d"),
      gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, "rgba(40,18,24,.56)");
    gradient.addColorStop(0.55, "rgba(51,26,21,.22)");
    gradient.addColorStop(1, "rgba(61,42,40,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    contact = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
    });
  }
  const m = mesh(parent, new T.PlaneGeometry(w, d), contact, x, y, z);
  m.castShadow = m.receiveShadow = false;
  m.rotation.x = -pi / 2;
  return m;
}
export function dispose(g) {
  g.traverse((o) => o.geometry?.dispose());
  g.removeFromParent();
}
