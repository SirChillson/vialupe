import {
  group,
  rod,
  box,
  cylinder,
  egg,
  faces,
  profile,
  pi,
  tau,
  cos,
  sin,
} from "./shapes.mjs";
import { weapons } from "./arsenal.mjs";
const wood = "#be7136",
  edge = "#fdc779",
  leather = "#63351e",
  wrap = "#934622",
  brass = "#d79342";
export const shieldGrip = { offset: 0.178, radius: 0.023 };

// The forearm loop is separate from the board so it can fit each arm.
// Its open ends stay anchored to the backing as the leather stretches.
export function shieldBand(g) {
  const loop = group(g, 0.048, 0, 0.094);
  loop.name = "Forearm strap";
  const path = [
    [0.085, 0],
    [0.077, -0.098],
  ];
  for (let i = 1; i <= 12; i++)
    path.push([
      0.077 * cos((pi * i) / 12),
      -0.098 - 0.077 * sin((pi * i) / 12),
    ]);
  path.push([-0.085, 0]);
  for (let i = 1; i < path.length; i++) {
    const [y, z] = path[i - 1],
      [v, w] = path[i];
    const link = box(
      loop,
      leather,
      0,
      (y + v) / 2,
      (z + w) / 2,
      0.064,
      Math.hypot(v - y, w - z) + 0.004,
      0.012,
    );
    link.rotation.x = Math.atan2(w - z, v - y);
    for (const side of [-1, 1])
      rod(
        loop,
        wrap,
        [side * 0.026, y, z - 0.005],
        [side * 0.026, v, w - 0.005],
        0.003,
      );
  }
  for (const side of [-1, 1]) {
    box(loop, wrap, 0, 0.096 * side, -0.006, 0.071, 0.04, 0.014);
    for (const x of [-0.022, 0.022])
      egg(loop, brass, x, 0.098 * side, -0.015, 0.006);
  }
  return loop;
}
export function weaponModel(g, id) {
  if (id === "shield") {
    const x = -shieldGrip.offset;
    cylinder(g, leather, x, 0, 0, shieldGrip.radius, 0.244);
    for (const k of [-1, 1]) cylinder(g, brass, x, 0.092 * k, 0, 0.026, 0.013);
    for (const k of [-1, 1])
      box(g, leather, x, k * 0.11, 0.057, 0.042, 0.028, 0.118);
    // The inside is visible to the player while bracing.
    for (let j = -3; j <= 3; j++) {
      const x = j * 0.074;
      const h = Math.sqrt(0.277 ** 2 - (Math.abs(x) + 0.037) ** 2);
      box(g, j % 2 ? "#94552d" : "#a86635", x, 0, 0.103, 0.071, 2 * h, 0.01);
    }
    for (const side of [-1, 1]) {
      box(g, leather, 0, 0.117 * side, 0.094, 0.432, 0.033, 0.017);
      for (const x of [-0.19, 0.19])
        egg(g, brass, x, 0.117 * side, 0.083, 0.009);
    }
    const face = group(g, 0, 0, 0.104);
    face.rotation.x = pi / 2;
    profile(
      face,
      "#643720",
      [
        [0, 0.29],
        [0.028, 0.311],
        [0.055, 0.307],
        [0.061, 0.277],
      ],
      24,
    );
    cylinder(face, brass, 0, 0.053, 0, 0.305, 0.016, 0.302, 24);
    cylinder(face, "#6c3218", 0, 0.061, 0, 0.275, 0.01, 0.274, 24);
    for (let j = -4; j <= 4; j++) {
      const x = 0.06 * j;
      const at = (u, k) => [u, 0.068, k * Math.sqrt(0.272 ** 2 - u * u)];
      for (let i = -2; i < 2; i++) {
        const l = x + i * 0.0146,
          r = l + 0.0146;
        const a = at(l, -1),
          b = at(l, 1),
          c = at(r, 1),
          d = at(r, -1);
        faces(face, j % 2 ? "#b97438" : "#ca8843", [a, b, c, c, d, a]);
      }
    }
    for (let j = 0; j < 12; j++) {
      const a = (tau * j) / 12;
      egg(face, edge, 0.288 * sin(a), 0.065, 0.288 * cos(a), 0.012);
      const at = (d, r) => [r * sin(a + d), 0.07, r * cos(a + d)];
      faces(face, j % 2 ? "#91492b" : "#f0bd63", [
        at(-0.19, 0.083),
        at(0.19, 0.083),
        at(0, j % 2 ? 0.17 : 0.225),
      ]);
    }
    profile(
      face,
      brass,
      [
        [0.067, 0.107],
        [0.078, 0.112],
        [0.087, 0.092],
        [0.118, 0.061],
        [0.13, 0.024],
      ],
      14,
    );
    return;
  }
  const w = weapons[id],
    big = w.hands === 2,
    bottom = big ? -0.314 : -0.128,
    guard = 0.11,
    wide = big ? 0.151 : 0.105;
  rod(g, leather, [0, bottom, 0], [0, guard, 0], 0.026);
  for (let y = bottom + 0.014; y < guard - 0.008; y += 0.031)
    cylinder(g, wrap, 0, y, 0, 0.028, 0.025, 0.027, 9).rotation.z = 0.1;
  cylinder(g, wood, 0, bottom, 0, 0.041, 0.042, 0.038, 9);
  cylinder(g, brass, 0, bottom + 0.02, 0, 0.042, 0.014, 0.043, 9);
  box(g, leather, 0, guard, 0, wide * 2, 0.043, 0.053);
  for (const k of [-1, 1]) {
    box(g, brass, k * wide, guard + 0.007, 0, 0.028, 0.057, 0.059).rotation.z =
      k * 0.24;
    cylinder(g, brass, 0, guard, 0.029 * k, 0.022, 0.008, 0.022, 8).rotation.x =
      pi / 2;
  }
  const L = w.length;
  const rows = [
    [0.126, 0.038],
    [0.169, 0.046],
    [0.127 + 0.73 * L, id === "dagger" ? 0.054 : 0.036],
    [0.127 + L, 0.003],
  ];
  for (let i = 1; i < rows.length; i++) {
    const [y, width] = rows[i - 1],
      [h, top] = rows[i];
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        const p = [0, y, 0.021 * b],
          q = [a * width, y, 0],
          r = [a * top, h, 0],
          s = [0, h, (i === 3 ? 0.003 : 0.021) * b];
        faces(g, a * b > 0 ? "#e7a95e" : "#bf723a", [p, q, r, r, s, p]);
        rod(g, edge, q, r, 0.0035, 0.0035, 4);
      }
  }
  for (const k of [-1, 1])
    rod(
      g,
      "#935022",
      [0, 0.184, 0.021 * k],
      [0, 0.123 + L * 0.673, 0.021 * k],
      0.004,
      0.001,
    );
}
export function onGround(g, id) {
  const p = group(g);
  weaponModel(p, id);
  p.rotation.x = pi / 2;
  if (id === "shield") {
    shieldBand(p);
    p.rotation.x = -pi / 2;
  } else p.position.z = -weapons[id].length * 0.44;
}
