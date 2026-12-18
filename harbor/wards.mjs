import { hang } from "./wind.mjs";
import {
  group,
  box,
  egg,
  rod,
  cylinder,
  profile,
  faces,
  pi,
  tau,
  sin,
  cos,
  dice,
  batch,
} from "./shapes.mjs";
import { garden, barrel, column, coil } from "./craft.mjs";
import { quay, gates } from "./town.mjs";
const lime = "#f2d8ac",
  sand = "#d0a372",
  shade = "#b38761",
  rust = "#b04c33",
  beam = "#764126",
  gold = "#e8ad49",
  teal = "#286062",
  iron = "#433b37";
const random = dice(301);

// The tree and its roots sit inside a stone-lined opening, above actual soil.
export function planter(g, r) {
  cylinder(g, "#745334", 0, 0.082, 0, r - 0.034, 0.164, r - 0.034, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12 - pi / 12 + 0.008,
      b = a + pi / 6 - 0.016;
    const at = (u, v, h) => [v * sin(u), h, v * cos(u)];
    const quad = (c, A, B, C, D) => faces(g, c, [A, B, C, A, C, D]);
    const sections = [
      [r - 0.078, 0],
      [r + 0.069, 0],
      [r + 0.069, 0.052],
      [r + 0.081, 0.066],
      [r + 0.081, 0.09],
      [r + 0.069, 0.099],
      [r + 0.069, 0.217],
      [r + 0.052, 0.235],
      [r - 0.078, 0.235],
    ];
    for (let j = 1; j < sections.length; j++) {
      const c = j === 4 ? sand : i % 3 ? lime : "#ddb786";
      const low = sections[j - 1],
        high = sections[j];
      quad(c, at(a, ...low), at(b, ...low), at(b, ...high), at(a, ...high));
      for (const u of [a, b])
        quad(
          c,
          at(u, ...low),
          at(u, ...high),
          at(u, r - 0.078, high[1]),
          at(u, r - 0.078, low[1]),
        );
    }
    quad(
      sand,
      at(a, r - 0.078, 0),
      at(a, r - 0.078, 0.235),
      at(b, r - 0.078, 0.235),
      at(b, r - 0.078, 0),
    );
  }
  const bed = group(g, 0, 0.157, 0);
  bed.scale.setScalar(r * 0.94);
  garden(bed, 0.61, 0.61);
}
// Gates align with the paved axis on one side and the dirt approach on the other.
export function wards(scene, blocks, { crate, pot, lights }) {
  function section(x, z, paint, yaw = 0) {
    const root = group(scene, x, 0, z, yaw);
    paint(root);
    batch(root);
    return root;
  }
  function wall(from, to, v, along = false) {
    const count = Math.ceil((to - from) / 1.14),
      w = (to - from) / count;
    const [x, z] = along ? [v, (from + to) / 2] : [(from + to) / 2, v];
    blocks.push([
      x,
      z,
      ...(along ? [0.52, (to - from) / 2] : [(to - from) / 2, 0.52]),
    ]);
    section(
      x,
      z,
      (g) => {
        const h = along ? 2.27 : 1.74;
        box(g, shade, 0, h / 2, 0, w * count, h, 0.46);
        for (let i = 0; i < count; i++) {
          const p = group(g, (i - (count - 1) / 2) * w, 0, 0);
          for (let j = 0; j < 4; j++) {
            box(
              p,
              ["#daba8d", "#e0c195", "#cfa97b", "#e6c39b"][
                Math.floor(random() * 4)
              ],
              0,
              (h * (j + 0.5)) / 4,
              0,
              w - 0.017,
              h / 4 - 0.019,
              0.51 + 0.04 * random(),
            );
          }
          box(p, lime, 0, h + 0.088, 0, w - 0.012, 0.172, 0.68);
          if (i % 2) box(p, sand, 0, h + 0.396, 0, 0.67, 0.46, 0.54);
        }
      },
      along ? pi / 2 : 0,
    );
  }
  for (const z of [quay.north, quay.south]) {
    let start = quay.west;
    for (const [x] of gates.filter((p) => p[1] === z)) {
      wall(start, x - 1.93, z);
      start = x + 1.93;
    }
    wall(start, quay.east, z);
  }
  wall(quay.north, -0.96, quay.east, true);
  wall(3.92, quay.south, quay.east, true);
  for (const [x, z] of gates) {
    const east = x === quay.east,
      r = east ? 2.95 : 2.14,
      h = east ? 5.04 : 3.03,
      w = east ? 1.54 : 0.83;
    if (east) {
      for (const k of [-1, 1])
        lights.lantern(x + w / 2, 2.47, z + k * r, pi / 2);
    } else
      lights.lantern(x - r, 2.03, z + (Math.sign(z) * w) / 2, z < 0 ? pi : 0);
    section(
      x,
      z,
      (g) => {
        for (const k of [-1, 1]) {
          const post = group(g, k * r, 0, 0);
          blocks.push([
            x + (east ? 0 : k * r),
            z + (east ? k * r : 0),
            w / 2 + 0.29,
            w / 2 + 0.29,
          ]);
          for (let i = 0; i < 9; i++)
            box(
              post,
              i % 3 ? sand : lime,
              0,
              ((i + 0.5) * h) / 9,
              0,
              w,
              h / 9 - 0.011,
              w,
            );
          for (const y of [0.24, h - 0.44, h])
            box(post, lime, 0, y, 0, w + 0.22, 0.2, w + 0.22);
          for (const a of [-1, 1]) {
            box(
              post,
              east ? rust : teal,
              0,
              h * 0.64,
              a * (w * 0.5 + 0.03),
              w * 0.59,
              h * 0.48,
              0.055,
            );
            box(
              post,
              gold,
              0,
              h * 0.7,
              a * (w * 0.5 + 0.07),
              w * 0.26,
              w * 0.26,
              0.06,
            ).rotation.z = 0.785;
          }
          if (east) {
            for (const a of [-1, 1])
              for (const b of [-1, 1])
                box(post, sand, a * 0.59, h + 0.35, b * 0.59, 0.45, 0.58, 0.45);
          } else cylinder(post, gold, 0, h + 0.21, 0, 0.19, 0.29, 0.084, 7);
        }
        if (east) {
          box(g, shade, 0, 3.84, 0, 4.47, 0.56, 1.04);
          box(g, lime, 0, 4.18, 0, 4.55, 0.17, 1.29);
          for (let i = -6; i < 7; i++) {
            const a = i * 0.216;
            box(
              g,
              i % 2 ? "#e9c59a" : lime,
              sin(a) * 2.22,
              1.71 + cos(a) * 2.22,
              0,
              0.471,
              0.42,
              1.18,
            ).rotation.z = -a;
          }
          for (const k of [-1, 1])
            egg(g, gold, 0, 3.89, k * 0.63, 0.29, 0.3, 0.07, true);
        }
      },
      east ? pi / 2 : 0,
    );
  }
  // Dyed cloth hangs across the narrow residential lanes above head height.
  for (const [x, z, width, yaw] of [
    [25.78, -6.15, 4.93, 0],
    [25.78, 7.46, 4.52, 0],
    [5.22, 10.72, 6.86, pi / 2],
    [30.11, -11.79, 5.73, pi / 2],
  ]) {
    section(
      x,
      z,
      (g) => {
        const height = (u) => 3.86 - 0.48 * (1 - ((2 * u) / width) ** 2);
        for (let j = 0; j < 12; j++) {
          const u = (j / 12 - 0.5) * width,
            v = u + width / 12;
          rod(g, beam, [u, height(u), 0], [v, height(v), 0], 0.019, 0.019, 4);
        }
        for (let j = 0; j < 4; j++) {
          const x = (j - 1.5) * 0.9,
            cloth = group(g),
            len = 0.57 + 0.19 * (j % 3),
            color = [teal, lime, rust, lime][j];
          for (let i = 0; i < 7; i++) {
            const edge = (k, t) => [
              x + (k - 3.5) * 0.104,
              height(x + (k - 3.5) * 0.104) -
                len * t +
                0.03 * t * sin(k * 0.71),
              t * (0.071 + 0.045 * cos(k * 2.03)),
            ];
            for (const [u, v, c] of [
              [0, 0.22, color],
              [0.22, 0.43, color],
              [0.43, 0.61, color],
              [0.61, 0.79, color],
              [0.79, 0.85, gold],
              [0.85, 1, color],
            ])
              faces(cloth, c, [
                edge(i, u),
                edge(i, v),
                edge(i + 1, v),
                edge(i, u),
                edge(i + 1, v),
                edge(i + 1, u),
              ]);
          }
          hang(cloth, (v) => Math.max(0, height(v.x) - v.y));
          for (const side of [-1, 1])
            box(
              g,
              beam,
              x + side * 0.24,
              height(x + side * 0.24),
              0.024,
              0.042,
              0.19,
              0.057,
            );
        }
      },
      yaw,
    );
  }
  // Low benches face the wrestling court. A handcart waits at the kiln.
  section(41.24, 4.37, (g) => {
    for (const k of [-1, 1])
      box(g, shade, k * 0.74, 0.244, 0, 0.31, 0.49, 0.47);
    box(g, lime, 0, 0.511, 0, 2.37, 0.141, 0.62);
  });
  blocks.push([41.24, 4.37, 1.45, 0.58]);
  section(34.35, -3.8, (g) => {
    for (const x of [-0.47, 0.47])
      box(g, beam, x, 0.54, 0.63, 0.09, 0.128, 3.17);
    for (let j = 0; j < 7; j++)
      box(
        g,
        j % 2 ? "#aa6135" : "#995c34",
        0,
        0.64,
        (j - 3) * 0.227,
        1.36,
        0.11,
        0.219,
      );
    for (const k of [-1, 1]) {
      rod(g, beam, [0.76 * k, 0.536, 0], [0.9 * k, 0.536, 0], 0.092);
      for (let j = 0; j < 3; j++)
        box(g, beam, k * 0.67, 0.76 + j * 0.144, 0, 0.079, 0.118, 1.67);
      for (let j = 0; j < 12; j++) {
        const p = group(g, k * 0.81, 0.549, 0);
        p.rotation.x = (j * tau) / 12;
        box(p, iron, 0, 0.516, 0, 0.095, 0.073, 0.29);
        box(p, beam, 0, 0.46, 0, 0.11, 0.086, 0.261);
        if (j % 2) box(p, beam, 0, 0.216, 0, 0.07, 0.446, 0.066);
      }
      pot(g, 0, 0.71, k * 0.35, 0.33);
    }
  });
  blocks.push([34.35, -3.18, 1.14, 1.91]);
  // The palaestra opens west to the main street.
  section(41, 8.5, (g) => {
    for (let i = -2; i <= 2; i++) {
      column(g, 3.89, i * 1.45, 3.17);
      blocks.push([44.89, 8.5 + i * 1.45, 0.66]);
    }
    box(g, rust, 3.89, 3.29, 0, 0.87, 0.24, 7);
    box(g, lime, 3.89, 3.5, 0, 1.12, 0.19, 7.29);
    for (const k of [-1, 1]) {
      const frame = group(g, k * 1.48, 0, 3.57);
      blocks.push([41 + k * 1.48, 12.07, 1.24, 0.56]);
      for (const a of [-1, 1])
        box(frame, beam, a * 0.81, 0.68, 0, 0.145, 1.39, 0.15);
      box(frame, beam, 0, 0.89, 0, 1.94, 0.2, 0.22);
      for (const a of [-1, 1]) {
        const shield = group(frame, a * 0.42, 0.89, -0.14);
        shield.rotation.x = pi / 2;
        cylinder(shield, gold, 0, 0, 0, 0.424, 0.124, 0.415, 16);
        cylinder(
          shield,
          k === 1 ? teal : rust,
          0,
          -0.08,
          0,
          0.364,
          0.069,
          0.37,
          16,
        );
        egg(shield, gold, 0, -0.112, 0, 0.118, 0.087, 0.118);
      }
    }
  });
  // Workshop courtyard. Fired pots to the north and a small bronze foundry on the east.
  section(41, -11.92, (g) => {
    profile(
      g,
      "#b65734",
      [
        [-0.03, 1.57],
        [0.95, 1.58],
        [1.83, 1.29],
        [2.45, 0.64],
        [3, 0.52],
      ],
      16,
    );
    for (const [y, r] of [
      [0.22, 1.58],
      [1, 1.59],
      [1.84, 1.31],
      [2.94, 0.61],
    ])
      cylinder(g, sand, 0, y, 0, r, 0.14, r, 16);
    cylinder(g, iron, 0, 3.018, 0, 0.418, 0.036, 0.422, 16);
    box(g, iron, 0, 0.58, 1.54, 0.938, 1.07, 0.11);
    for (let j = -3; j <= 3; j++) {
      const a = j * 0.442;
      box(
        g,
        lime,
        0.61 * sin(a),
        0.83 + 0.61 * cos(a),
        1.53,
        0.258,
        0.244,
        0.28,
      ).rotation.z = -a;
    }
    for (let j = 0; j < 4; j++)
      pot(g, -2.08 - j * 0.19, 0, j * 0.89, 0.35 + 0.092 * random());
    for (let j = 0; j < 3; j++) barrel(g, 2.1, 1.21 * j, 0.84);
  });
  blocks.push(
    [41, -11.92, 1.94],
    [38.64, -10.6, 0.89, 2],
    [43.14, -10.72, 0.71, 1.81],
  );
  lights.flame(group(scene, 41, 0.08, -10.21), 0.91, 0.63, 5.8, 5);
  section(44.3, -5.67, (g) => {
    box(g, shade, 0, 0.43, 0, 1.79, 0.86, 2.3);
    box(g, iron, 0, 0.922, 0, 1.86, 0.132, 2.39);
    for (let i = 0; i < 33; i++)
      egg(
        g,
        i % 4 ? iron : "#ed5523",
        random() - 0.53,
        1.04,
        random() * 1.52 - 0.78,
        0.141,
      );
    // The coals are open to the sky. A firebrick back and cheeks
    // shield the wall, and the tuyere enters at the depth of the fuel.
    for (let j = 0; j < 7; j++) {
      for (let k = -2; k <= 2; k++)
        box(
          g,
          (j + k) % 3 ? "#944731" : "#b46442",
          0.77,
          0.981 + j * 0.187,
          k * 0.472,
          0.273,
          0.176,
          0.456,
        );
      for (const side of [-1, 1])
        for (let i = 0; i < 3 - j * 0.5; i++)
          box(
            g,
            j % 2 ? "#8a4533" : "#c1734a",
            0.412 - i * 0.423,
            0.99 + j * 0.184,
            side * 1.071,
            0.408,
            0.169,
            0.221,
          );
    }
    for (let i = 0; i < 6; i++)
      box(g, "#c29261", 0.761, 2.238, (i - 2.5) * 0.425, 0.38, 0.138, 0.416);
    rod(g, iron, [0.93, 1.12, 0], [0.39, 1.12, 0], 0.142, 0.092, 10);
    for (const k of [-1, 1])
      for (let j = 0; j < 4; j++)
        box(
          g,
          j % 2 ? sand : shade,
          -0.901,
          0.132 + j * 0.208,
          k * 0.54,
          0.061,
          0.184,
          1.061,
        );
    cylinder(g, beam, -1.68, 0.426, 0.8, 0.389, 0.852, 0.354, 9);
    box(g, iron, -1.68, 0.961, 0.8, 0.47, 0.21, 0.49);
    box(g, iron, -1.68, 1.11, 0.8, 0.52, 0.15, 0.88);
    rod(g, iron, [-1.68, 1.1, 0.38], [-1.68, 1.12, -0.14], 0.105, 0.027);
    // Iron quench tub, drawn close to the anvil.
    cylinder(g, iron, -1.56, 0.341, -0.92, 0.324, 0.68, 0.427, 12);
    for (const h of [0.123, 0.574, 0.672])
      cylinder(
        g,
        "#85766a",
        -1.56,
        h,
        -0.92,
        0.354 + h * 0.14,
        0.043,
        0.359 + h * 0.14,
        12,
      );
    cylinder(g, "#377374", -1.56, 0.695, -0.92, 0.391, 0.016, 0.399, 12);
    for (const k of [-1, 1])
      rod(
        g,
        iron,
        [-1.42, 0.708, -0.89],
        [-1.68, 0.988, -0.93 + k * 0.09],
        0.021,
      );
  });
  blocks.push(
    [44.3, -5.67, 1.25, 1.61],
    [42.67, -4.87, 0.64],
    [42.88, -6.59, 0.69, 0.7],
  );
  lights.flame(group(scene, 44.09, 1.071, -5.67), 1.07, 0.786, 8.6, 6.4);
  for (const side of [-1, 1])
    lights.flame(
      group(scene, 44.06, 1.073, -5.67 + side * 0.517),
      0.55,
      0.472,
      0,
      0,
    );
  // A loading yard on the north quay. Bolt ends and a suspended hook face the water.
  section(-4, -29, (g) => {
    cylinder(g, shade, 0, 0.23, 0, 0.985, 0.46, 0.9, 10);
    cylinder(g, beam, 0, 2.29, 0, 0.23, 4.24, 0.18, 8);
    box(g, beam, -1.1, 4, 0, 5.6, 0.24, 0.23);
    rod(g, beam, [0, 1.66, 0], [-3.27, 4, 0], 0.132);
    for (const y of [0.48, 1.72, 3.82, 4.16])
      cylinder(g, iron, 0, y, 0, 0.256, 0.1);
    rod(g, iron, [-3.63, 4, 0], [-3.63, 1.96, 0], 0.032);
    for (let i = -1; i <= 1; i++)
      rod(g, sand, [-3.63, 1.96, 0], [-3.63, 1.21, i * 0.66], 0.026);
    for (let i = 0; i < 2; i++) crate(g, -3.63, 0.35, i * 0.89 - 0.44);
    for (const k of [-1, 1]) coil(g, 0.28, 0.032, k * 1.26, 0.32);
  });
  blocks.push([-4, -29, 1.21]);
}
