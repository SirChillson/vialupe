import { groundCover, details } from "./verges.mjs";
import {
  group,
  box,
  egg,
  rod,
  profile,
  cylinder,
  line,
  faces,
  dice,
  tau,
  pi,
  cos,
  sin,
  batch,
} from "./shapes.mjs";
import { column, olive, cypress, barrel, coil } from "./craft.mjs";
import { verge, reserved } from "./landscape.mjs";
import { terrainY, river, streamEdge, rows } from "./town.mjs";
import { flame } from "./wards.mjs";

const oak = "#75452d",
  wood = "#ad7040",
  cut = "#e8b976",
  rock = "#987e63",
  ivory = "#ffe4b7",
  lime = "#e8c397",
  rust = "#b34c31",
  green = "#43633b",
  blue = "#305a6b",
  brass = "#eba641";
function pine(g, random) {
  const bark = "#754e39";
  profile(
    g,
    bark,
    [
      [-0.34, 0.38],
      [0.52, 0.24],
      [2.04, 0.186, 0.159, 0.079],
      [3.59, 0.167, 0.13, -0.165],
      [4, 0.116],
    ],
    7,
  );
  for (let i = 0; i < 9; i++) {
    const a = i * 2.399,
      r = 1.55 * (1 - i / 12),
      y = 3.03 + i * 0.189;
    const x = r * cos(a),
      z = r * sin(a);
    rod(g, bark, [0, y - 0.94, 0], [x, y + 0.05, z], 0.106, 0.052, 5);
    if (i < 6)
      rod(
        g,
        bark,
        [0, 0.21, 0],
        [0.72 * cos(a), -0.06, 0.72 * sin(a)],
        0.14,
        0.049,
        5,
      );
    for (let j = 0; j < 4; j++) {
      const xx = x + 0.46 * sin(a + j * 1.57),
        zz = z + 0.46 * cos(a + j * 1.57);
      egg(
        g,
        j % 2 ? "#335339" : "#4b6939",
        xx,
        y,
        zz,
        0.94,
        0.61,
        0.79,
      ).rotation.y = a;
      egg(
        g,
        random() < 0.42 ? "#657d3d" : "#788949",
        xx,
        y + 0.31,
        zz,
        0.79,
        0.48,
        0.77,
      ).rotation.y = a;
    }
  }
}
function trellis(g, d, random) {
  for (const x of [-d / 2, 0, d / 2]) {
    box(g, oak, x, 0.53, 0, 0.106, 1.68, 0.131);
    box(g, wood, x, 1.19, 0, 0.118, 0.106, 0.774);
  }
  for (const h of [0.81, 1.22]) box(g, wood, 0, h, 0, d, 0.059, 0.058);
  for (let i = 0; i < d; i++) {
    const p = group(g, -d / 2 + i + 0.5, 0, 0);
    line(
      p,
      oak,
      [
        [0.08, -0.36, 0.03],
        [-0.12, 0.45, 0],
        [0.08, 1, 0],
        [0.34, 1.18, 0.03],
      ],
      0.068,
      0.043,
      5,
    );
    for (let j = 0; j < 14; j++) {
      const a = j * 2.39;
      const x = 0.44 * sin(a),
        z = 0.35 * cos(a);
      const y = 1.23 + random() * 0.21 - 0.18 * Math.abs(cos(a));
      egg(
        p,
        ["#628131", "#809536", "#49682b", "#99ab42"][j % 4],
        x,
        y,
        z,
        0.278,
        0.097,
        0.29,
      ).rotation.set(0.44 * cos(a), a, 0.27 * sin(a));
    }
    for (const k of [-1, 1])
      for (let j = 0; j < 8; j++) {
        egg(
          p,
          j % 2 ? "#613969" : "#50305c",
          k * 0.23 + 0.095 * sin(j * 2.4),
          0.971 - j * 0.045,
          k * 0.295 + 0.091 * cos(j * 2.4),
          0.081 - j * 0.0035,
        );
      }
  }
}
function tent(g, stripe) {
  for (const k of [-1, 1]) {
    for (let j = 0; j < 6; j++)
      box(
        g,
        j % 3 ? stripe : "#f7cc8d",
        k * 0.91,
        0.991,
        (j - 2.5) * 0.568,
        2.78,
        0.054,
        0.573,
      ).rotation.z = -k * 0.843;
    box(g, oak, 0, 0.923, k * 1.78, 0.082, 2.44, 0.105);
    for (const side of [-1, 1])
      rod(g, cut, [0, 2.09, k * 1.72], [2.25 * side, -0.12, k * 2.02], 0.027);
  }
  box(g, oak, 0, 2.09, 0, 0.083, 0.105, 4.07);
  faces(g, stripe, [
    [-1.86, -0.1, -1.711],
    [0, 2.11, -1.711],
    [1.86, -0.1, -1.711],
  ]);
  box(g, "#775c45", 0, 0.035, 0, 3.82, 0.217, 3.58);
  barrel(g, -0.68, 1.69, 0.8);
}
function beacon(g, mill) {
  const top = mill ? 3.97 : 8.67,
    bottom = mill ? 2.1 : 2.67;
  profile(
    g,
    "#eed1a2",
    [
      [-0.83, bottom],
      [0.25, bottom],
      [top, bottom * 0.71],
    ],
    14,
  );
  for (let i = 0; i < 6; i++) {
    const r = bottom * (1 - i * 0.057) + 0.036;
    cylinder(
      g,
      i % 2 ? lime : mill ? blue : rust,
      0,
      (top * i) / 5,
      0,
      r,
      i === 5 ? 0.21 : 0.145,
      r,
      14,
    );
  }
  for (let k = 0; k < 7; k++) {
    const p = group(g, 0, 0, 0, (k * tau) / 7 + pi / 14);
    box(p, "#644538", 0, top - 0.93, bottom * 0.73, 0.33, 0.76, 0.24);
    box(p, lime, 0, top - 1.31, bottom * 0.73, 0.44, 0.119, 0.33);
  }
  for (let i = 0; i < 14; i++) {
    const wall = group(g, 0, 0, 0, (i * tau) / 14 + pi / 14);
    for (let j = 0; j < 6; j++) {
      const h = (((i * 23 + j * 17) % 29) / 29) * (top - 1.5) + 0.29;
      box(
        wall,
        j % 3 ? "#d8ad7b" : "#d1a374",
        0.67 * sin(i * 12 + j * 7),
        h,
        bottom * (1 - (0.29 * h) / top) * 0.975,
        0.274,
        0.112,
        0.028,
      );
    }
    if (i % 2 === 0) {
      box(
        wall,
        mill ? blue : rust,
        0,
        top - 0.86,
        bottom * 0.738,
        0.04,
        0.72,
        0.16,
      );
      box(wall, ivory, 0, top - 0.521, bottom * 0.738, 0.62, 0.095, 0.38);
    }
  }
  const entry = group(g, 0, 0, 0, pi / 14);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++)
      box(
        entry,
        j % 2 ? "#995434" : "#a66937",
        side * (j + 0.5) * 0.158,
        1.056,
        bottom * 1.014,
        0.15,
        2.09,
        0.031,
      );
    for (const h of [0.53, 1.78])
      box(
        entry,
        "#503936",
        side * 0.313,
        h,
        bottom * 1.026,
        0.586,
        0.079,
        0.049,
      );
    egg(entry, brass, side * 0.132, 1.09, bottom * 1.04, 0.066);
  }
  box(entry, oak, 0, 1.04, bottom * 0.956, 1.31, 2.29, 0.22);
  for (let k = -1; k <= 1; k += 2)
    box(entry, lime, k * 0.732, 1.09, bottom * 0.958, 0.173, 2.35, 0.255);
  box(entry, wood, 0, 2.27, bottom * 0.952, 1.89, 0.186, 0.33);
  if (mill) {
    cylinder(g, rust, 0, 4.71, 0, 1.98, 1.42, 0.12, 14);
    egg(g, brass, 0, 5.46, 0, 0.137);
    rod(g, oak, [0, 3.56, 1.35], [0, 3.56, 2.37], 0.157);
  } else {
    cylinder(g, lime, 0, 8.81, 0, 2.37, 0.26, 2.37, 14);
    cylinder(g, blue, 0, 9.05, 0, 2.29, 0.21, 2.29, 14);
    for (let j = 0; j < 8; j++) {
      const a = (j * pi) / 4;
      column(group(g, 0, 9.15, 0), 1.71 * cos(a), 1.71 * sin(a), 2.91);
    }
    cylinder(g, rust, 0, 12.74, 0, 2.49, 1.42, 0.23, 12);
    cylinder(g, brass, 0, 13.53, 0, 0.23, 0.47, 0.055, 8);
    cylinder(g, "#48382e", 0, 9.51, 0, 0.47, 0.72, 1.04);
  }
}
function span(g, stone) {
  for (let i = -11; i <= 11; i++) {
    const p = group(g, i * 0.4, 0, 0);
    box(
      p,
      stone ? (i % 3 ? lime : "#f6dbb0") : i % 3 ? wood : "#8f542e",
      0,
      -0.102,
      0,
      0.391,
      0.194,
      3.76,
    );
    for (const k of [-1, 1]) {
      if (stone)
        box(p, i % 3 ? rock : lime, 0, 0.12, k * 1.88, 0.39, 0.29, 0.32);
      else cylinder(p, "#594539", 0, 0.003, k * 1.6, 0.026, 0.015, 0.026, 5);
    }
  }
  for (const k of [-1, 1]) {
    box(g, stone ? rock : oak, 0, -0.282, k * 1.47, 9.11, 0.237, 0.284);
    for (let i = -2; i <= 2; i++) {
      const p = group(g, i * 2.16, 0, k * 1.87);
      if (stone) {
        box(p, lime, 0, 0.41, 0, 0.391, 0.861, 0.412);
        box(p, ivory, 0, 0.891, 0, 0.467, 0.131, 0.463);
      } else {
        cylinder(p, oak, 0, -0.438, 0, 0.13, 2.66, 0.131, 8);
        for (let j = 0; j < 3; j++)
          cylinder(p, cut, 0, 0.661 + j * 0.053, 0, 0.15, 0.046, 0.148, 8);
        if (i < 2)
          line(
            p,
            cut,
            [
              [0, 0.72, 0],
              [1.08, 0.514, 0],
              [2.16, 0.72, 0],
            ],
            0.045,
          );
      }
    }
    if (stone) box(g, lime, 0, 0.614, k * 1.88, 8.59, 0.19, 0.266);
  }
}

export function countryside(scene, blocks, register, { pot, crate }) {
  const random = dice(227),
    landmarks = [],
    updates = [],
    shade = [];
  function patch(x, z, paint, yaw = 0) {
    const p = group(scene, x, terrainY(x, z), z, yaw);
    paint(p);
    batch(p);
    return p;
  }
  function asset(x, z, paint, w, name, examine, ink = "#c49665", angle = 0, d) {
    const root = patch(x, z, paint, angle);
    blocks.push([x, z, w, d]);
    landmarks.push([x, z, w * 0.84, ink]);
    shade.push([x, z, w, d ?? w]);
    register("site-" + x + "-" + z, root, { name, examine, kind: "site" }, []);
    return root;
  }
  for (const [i, z] of river.crossings.entries()) {
    const p = group(scene, river.x, 0, z);
    span(p, !i);
    batch(p);
    for (const k of [-1, 1]) blocks.push([75, z + k * 1.894, 4.78, 0.344]);
  }
  const light = asset(
    3,
    -50,
    (g) => beacon(g, false),
    3,
    "The Pharos",
    "The stone on the seaward side has worn as smooth as soap.",
    "#c75c3e",
  );
  updates.push(flame(group(light, 0, 9.9, 0), 2.67));
  // A half-planked ship on stocks. The yard faces the crane and slipway.
  asset(
    13,
    -27.8,
    (g) => {
      box(g, oak, 0, 0.41, 0, 8.4, 0.29, 0.15);
      for (let i = -4; i <= 4; i++) {
        const p = group(g, i, 0, 0),
          r = 1.61 - 0.061 * i * i;
        box(p, wood, 0, 0.17, 0, 0.263, 0.405, 2.98);
        for (const k of [-1, 1]) {
          line(
            p,
            oak,
            [
              [0, 0.48, 0],
              [0, 0.71, k * r * 0.66],
              [0, 1.19, k * r],
              [0, 2, k * r * 1.12],
            ],
            0.104,
            0.079,
          );
          rod(p, wood, [0, 0, k * 1.67], [0, 1.12, k * r], 0.096);
        }
      }
      for (const k of [-1, 1])
        for (let j = 0; j < 4; j++) {
          const path = Array.from({ length: 9 }, (_, i) => [
            i - 4,
            0.865 + j * 0.196,
            k * (1.61 - 0.061 * (i - 4) ** 2) * (0.83 + j * 0.097),
          ]);
          line(g, j % 2 ? wood : "#cc9055", path, 0.104, 0.104, 6);
        }
    },
    4.54,
    "Shipwright’s cradle",
    "A child has scratched a little fleet of warships into the keel.",
    "#925032",
    0,
    2.06,
  );
  for (const [x, z, a] of [
    [7, -29.1, 0.2],
    [20, -28, 0],
    [32, -37.3, 0.05],
    [35, -43.6, 0.55],
    [42, -37.36, 1.21],
  ]) {
    asset(
      x,
      z,
      (g) => {
        for (let i = 0; i < 6; i++) {
          const row = i < 3 ? 0 : i < 5 ? 1 : 2,
            u = (i - [1, 3.5, 5][row]) * 0.47,
            v = row * 0.398 + 0.21;
          rod(g, oak, [u, v, -1.84], [u, v, 1.84], 0.233, 0.224, 9);
          for (const k of [-1, 1]) {
            rod(g, cut, [u, v, 1.837 * k], [u, v, 1.86 * k], 0.19, 0.19, 9);
            rod(g, wood, [u, v, 1.86 * k], [u, v, 1.87 * k], 0.09, 0.088, 9);
          }
        }
      },
      a > 1 ? 2.23 : 1.28,
      "Seasoned pine",
      "The red mark on the ends belongs to the shipyard.",
      "#ac7245",
      a,
      a > 1 ? 1.3 : 2.26,
    );
  }
  const mill = asset(
    39,
    47,
    (g) => beacon(g, true),
    2.49,
    "Grain mill",
    "A floury handprint on the latch. A much smaller one on the lintel.",
    "#b47b48",
    pi,
  );
  const wheel = group(mill, 0, 3.56, 2.32);
  for (let i = 0; i < 8; i++) {
    const p = group(wheel);
    p.rotation.z = (i * pi) / 4;
    box(p, oak, 0, 1.54, 0, 0.058, 3.17, 0.058);
    faces(p, ivory, [
      [0, 0.57, 0],
      [0, 3.12, 0],
      [0.877, 3.03, -0.145],
    ]);
    rod(p, cut, [0, 0.57, 0], [0.88, 3.03, -0.145], 0.023);
  }
  egg(wheel, wood, 0, 0, 0, 0.23);
  batch(wheel);
  updates.push((t) => (wheel.rotation.z = -0.44 * t));
  for (const [x, z, d] of rows)
    asset(
      x,
      z,
      (g) => trellis(g, d, random),
      0.72,
      "Grapevines",
      "The fruit on the side facing the road has all been picked.",
      "#687637",
      pi / 2,
      d / 2 + 0.36,
    );
  for (const [x, z] of [
    [16, 40],
    [21, 40],
    [11, 44],
    [15, 48],
    [22.8, 48],
    [10.6, 38.6],
    [17.1, 51.1],
    [26.34, 45.2],
    [24, 36.1],
  ]) {
    asset(
      x,
      z,
      (g) => olive(g, 0, 0, 1.13),
      0.733,
      "Olive tree",
      "A strip of linen tied round the trunk bears a family name.",
      "#687834",
      random() * tau,
    );
  }
  for (const [x, z] of [
    [53, 48.8],
    [60, 42],
    [16, 45.8],
  ]) {
    asset(
      x,
      z,
      (g) => {
        for (const k of [-1, 1]) barrel(g, 0, k * 0.47);
        barrel(g, 0.93, 0);
        coil(g, 0, 1.03, 0.47, 0.26);
      },
      1.44,
      "Cooper’s barrels",
      "They smell of resin and last year’s wine.",
    );
  }
  for (const [x, z, k] of [
    [90, 37, 1],
    [95, 45, 0],
    [100.72, 40, 0],
    [56, -42, 1],
  ]) {
    asset(
      x,
      z,
      (g) => tent(g, k ? rust : blue),
      2.37,
      "Pitched tent",
      "Sandals outside. A very loud snore inside.",
      k ? "#b85a38" : "#365d69",
      k ? 1.27 : -1.98,
      2.41,
    );
  }
  patch(95, 35.81, (g) => {
    for (let i = 0; i < 12; i++)
      egg(
        g,
        rock,
        0.74 * sin(i * 0.524),
        0.053,
        0.74 * cos(i * 0.524),
        0.236,
        0.217,
        0.23,
      );
    for (let i = 0; i < 6; i++)
      box(
        group(g, 0, 0.11, 0, i * 0.594),
        oak,
        0,
        0.028 * i,
        0,
        1.14,
        0.131,
        0.153,
      );
  });
  blocks.push([95, 35.81, 1.11]);
  updates.push(
    flame(group(scene, 95, terrainY(95, 35.81) + 0.19, 35.81), 1.48),
  );
  // Ancient enclosure on the far bank. Ragged heights preserve sight lines
  // into the clearing and the broken lintel frames the road from the west.
  for (const [x, z, h] of [
    [88, -39, 4.88],
    [88, -42, 4.8],
    [91, -45, 1.33],
    [94, -46, 4.14],
    [97, -45, 3.48],
    [100, -42, 1.24],
    [99, -37, 3.34],
    [96, -35, 1.27],
    [92, -35, 3.86],
  ]) {
    asset(
      x,
      z,
      (g) => {
        box(g, rock, 0, -0.117, 0, 1.27, 0.4, 1.27);
        column(g, 0, 0, h);
        for (let i = 0; i < 12; i++) {
          const a = 2.4 * i;
          egg(
            g,
            i % 3 ? green : "#859143",
            0.31 * cos(a),
            0.09 + 0.097 * i,
            0.31 * sin(a),
            0.146,
            0.19,
            0.129,
          );
        }
      },
      0.964,
      "Old sanctuary",
      "The name has been hammered off. A pair of carved feet remains.",
      "#e3c595",
    );
  }
  patch(88, -40.5, (g) => {
    box(g, lime, 0, 4.89, 0, 0.98, 0.554, 4.22);
    box(g, ivory, 0, 5.24, 0, 1.16, 0.164, 4.48);
    for (let i = -9; i <= 9; i++)
      box(g, rust, -0.5, 4.92, i * 0.2, 0.036, 0.144, 0.142).rotation.x =
        pi / 4;
  });
  for (const [x, z] of [
    [91, 14],
    [94, 17.38],
    [101, 17.84],
    [103, 6],
    [104, 12],
    [91.17, 1.83],
  ]) {
    asset(
      x,
      z,
      (g) => {
        for (let i = 0; i < 5; i++) {
          const a = i * 2.4;
          const stone = egg(
            g,
            i % 2 ? "#726153" : "#998374",
            0.67 * cos(a),
            0.226,
            0.75 * sin(a),
            0.896,
            0.655 + 0.155 * i,
            0.84,
          );
          stone.rotation.y = a;
          for (let j = 1; j < 4; j++)
            egg(
              g,
              j % 2 ? "#c46b3a" : "#69917d",
              1.18 * cos(a),
              0.41 + 0.14 * j,
              1.22 * sin(a),
              0.236,
              0.211,
              0.273,
            ).rotation.y = a;
        }
      },
      1.94,
      "Copper outcrop",
      "Green stains trace the seams of copper through the rock.",
      "#9d7254",
    );
  }
  patch(101, 21, (g) => {
    for (const s of [-1, 1]) {
      box(g, oak, s * 1.41, 1.66, 0, 0.28, 3.62, 0.31);
      rod(g, wood, [s * 1.41, 1.92, 0], [s * 0.55, 3.03, 0], 0.11);
    }
    box(g, wood, 0, 3.21, 0, 3.82, 0.31, 0.316);
    cylinder(g, oak, 0, 2.59, 0, 0.27, 0.27).rotation.z = pi / 2;
    rod(g, cut, [0, 2.81, 0], [0, 1.16, 0], 0.034);
    crate(g, 0, 0.31, 0);
  });
  blocks.push([101, 21, 1.86, 0.784]);
  details(patch, blocks, { pot, crate });
  const rockColors = ["#ac916e", "#b49f83", "#93816e", "#d4b68d"];
  const prototypes = Array.from({ length: 5 }, (_, i) => {
    const g = group(null);
    if (i < 3) pine(g, random);
    else cypress(g, 4.48 + random());
    batch(g);
    return g;
  });
  const plants = [];
  // Woodland is concentrated in belts, leaving the meadow and sight lines clear.
  for (const [u, v, w, d, count] of [
    [47, -49, 22, 14, 147],
    [23, -49, 13, 10, 38],
    [59, -19, 8, 13, 24],
    [92, -51, 16, 12, 41],
    [85, -14, 5, 14, 23],
    [19, 59, 19, 5, 19],
    [52, 55, 17, 8, 28],
    [87, 52, 8, 11, 27],
    [9, -40, 7, 6, 11],
    [15, 26, 12, 3, 15],
    [56, 7, 9, 3, 8],
    [99, 27, 6, 3, 6],
  ]) {
    for (let i = 0; i < count; i++) {
      const x = u + w * (2 * random() - 1),
        z = v + d * (2 * random() - 1);
      if (
        x < -0.3 ||
        x > 108 ||
        Math.abs(z) > 63 ||
        streamEdge(x, z) < 4.9 ||
        verge(x, z) < 1.49 ||
        reserved(x, z, 1.51)
      )
        continue;
      if (
        blocks.some(
          ([a, b, r, h = r]) =>
            Math.abs(x - a) < r + 1.04 && Math.abs(z - b) < h + 1.04,
        )
      )
        continue;
      if (plants.some(([a, b]) => Math.hypot(a - x, b - z) < 2.91)) continue;
      plants.push([x, z]);
      shade.push([x, z, 1.63, 1.63]);
      const pineTree = z < -29 || x > 80,
        kind = pineTree ? i % 3 : 3 + (i % 2);
      const size = 0.79 + random() * 0.47;
      const p = prototypes[kind].clone();
      scene.add(p);
      p.position.set(x, terrainY(x, z), z);
      p.rotation.y = random() * tau;
      p.scale.setScalar(size);
      blocks.push([x, z, 0.61 * size]);
      landmarks.push([
        x,
        z,
        pineTree ? 1.17 : 0.67,
        pineTree ? "#43633b" : "#4d7134",
      ]);
    }
  }
  // Limestone escarpments back the quarry and close the playable perimeter.
  function ridge(x, z, r, h, solid) {
    patch(x, z, (p) => {
      for (let j = 0; j < 5; j++) {
        const a = j * 2.4,
          k = j ? 0.64 : 0;
        const b = egg(
          p,
          rockColors[Math.floor(random() * 4)],
          r * k * cos(a),
          -0.34,
          r * k * sin(a),
          r * (j ? 0.73 : 1.09),
          j ? h * (0.4 + random() * 0.36) : h,
          r * 0.85,
        );
        b.rotation.y = a;
        b.rotation.z = 0.11 * random();
      }
    });
    if (solid) {
      shade.push([x, z, r * 1.78, r * 1.78]);
      blocks.push([x, z, r * 1.26 + 0.19]);
      landmarks.push([x, z, r * 1.12, "#ab967c"]);
    }
  }
  for (let i = 0; i < 2; i++)
    for (let x = -4; x <= 115; x += 2.6 + random() * 2.32) {
      if (Math.abs(x - 75) > 3.6)
        ridge(
          x,
          (i ? 1 : -1) * (68 + 1.33 * random()),
          2.54 + random(),
          2 + 5 * random(),
          true,
        );
    }
  for (let z = -65; z < 66; z += 3.36)
    ridge(111 + random(), z, 2.39 + random(), 3 + 6 * random(), true);
  for (const [x, z, r, h] of [
    [105, -4, 3.4, 6.2],
    [107, 1, 2.29, 5.17],
    [107, 8, 2.1, 4.2],
    [106, 17, 2.77, 4.41],
    [105, 21, 1.85, 2.9],
    [70, 41, 1.13, 2.18],
    [7, 57, 2.9, 2.77],
    [24, -41, 2.17, 3.11],
    [80, -17, 1.34, 1.71],
    [13.63, -46.2, 2.13, 2.28],
  ])
    ridge(x, z, r, h, true);
  // Shore and river stones below the walkable line.
  for (let z = -65; z < 66; z += 5) {
    patch(75, z, (g) => {
      for (let i = 0; i < 20; i++) {
        const v = random() * 5,
          k = i % 2 ? 1 : -1;
        if (river.crossings.some((j) => Math.abs(j - z - v) < 2.17)) continue;
        const x =
          75 +
          k * (2.87 + random() * 0.54) +
          0.45 * sin((z + v) * 0.36) +
          0.32 * cos((z + v) * 0.68);
        const r = 0.14 + random() * 0.316;
        egg(
          g,
          rockColors[i % 4],
          x - 75,
          terrainY(x, z + v) - terrainY(75, z),
          v,
          r,
          r * 0.9,
          r * 0.83,
        );
      }
    });
    if (z >= -25 && z < 21) continue;
    patch(-6, z, (g) => {
      for (let i = 0; i < 13; i++)
        egg(
          g,
          rockColors[i % 4],
          -0.36 - random() * 1.37,
          -0.53 - terrainY(-6, z),
          random() * 5,
          0.4 + random() * 0.53,
          0.44 + random() * 0.42,
          0.66,
        );
    });
  }
  groundCover(scene, shade);
  return {
    landmarks,
    shade,
    update(t) {
      for (const f of updates) f(t);
    },
  };
}
