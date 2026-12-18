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
    for (let j = -3; j <= 3; j++) {
      rod(
        g,
        j % 3 ? stripe : cut,
        [0, 2.064, j * 0.568],
        [k * 1.879, -0.021, j * 0.568],
        0.026,
        0.037,
        5,
      );
    }
    for (const side of [-1, 1]) {
      const stake = group(g, 2.079 * side, 0.044, k * 2);
      cylinder(stake, oak, 0, 0, 0, 0.047, 0.38, 0.046, 6);
      cylinder(stake, cut, 0, 0.097, 0, 0.063, 0.092, 0.061, 6);
    }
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
const millAxis = 6.12;
function beacon(g, mill) {
  const top = mill ? 6.84 : 8.67,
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
  const entry = group(g, 0, 0, 0, mill ? -pi / 14 : pi / 14);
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
    // The gearing sits in a timber collar. Keep even the lowest spar
    // above the lintel and outboard of the conical roof.
    for (const [y, r, h, color] of [
      [0.27, 2.17, 0.31, rock],
      [2.49, 1.976, 0.087, lime],
      [4.39, 1.81, 0.124, wood],
      [6.52, 1.62, 0.29, oak],
      [6.81, 1.79, 0.21, wood],
    ])
      cylinder(g, color, 0, y, 0, r, h, r, 14);
    for (let k = 0; k < 14; k++) {
      const p = group(g, 0, 0, 0, (k * tau) / 14 + pi / 14);
      box(p, wood, 0, 6.53, 1.61, 0.123, 0.59, 0.33);
      if (k % 3 === 0) {
        const frame = group(p, 0, 3.66, 1.769);
        frame.rotation.x = -0.09;
        box(frame, "#44352c", 0, 0, 0, 0.534, 0.938, 0.084);
        for (const sign of [-1, 1]) {
          box(frame, ivory, sign * 0.309, 0, 0, 0.101, 1.117, 0.13);
          box(frame, oak, sign * 0.105, 0, 0.065, 0.051, 0.958, 0.071);
          box(frame, lime, 0, sign * 0.49, 0.078, 0.79, 0.112, 0.26);
        }
      }
      for (let j = 0; j < 3; j++)
        box(
          p,
          k % 3 ? rock : "#99795c",
          (j - 1) * 0.298,
          0.55,
          2.027,
          0.288,
          0.189,
          0.097,
        );
    }
    for (let j = 0; j < 6; j++) {
      const r = 2.027 - j * 0.311;
      cylinder(
        g,
        j % 2 ? "#b85134" : "#c95e3a",
        0,
        7.093 + j * 0.245,
        0,
        r,
        0.286,
        r - 0.342,
        28,
      );
      for (let i = 0; i < 28; i++) {
        const p = group(g, 0, 0, 0, (i * tau) / 28);
        rod(
          p,
          "#e58959",
          [0, 6.958 + j * 0.245, r],
          [0, 7.192 + j * 0.245, r - 0.29],
          0.032,
          0.026,
          5,
        );
      }
    }
    egg(g, brass, 0, 8.56, 0, 0.137, 0.23, 0.137);
    rod(g, oak, [0, millAxis, 1.26], [0, millAxis, 2.61], 0.196, 0.16, 10);
    for (const z of [1.72, 2.17])
      rod(
        g,
        brass,
        [0, millAxis, z],
        [0, millAxis, z + 0.09],
        0.218,
        0.218,
        12,
      );
    for (let j = 0; j < 6; j++)
      box(
        entry,
        j % 2 ? wood : oak,
        0,
        1.39 + j * 0.121,
        2.192,
        0.164,
        0.094,
        0.056,
      );
    for (let j = 0; j < 3; j++)
      box(
        entry,
        lime,
        0,
        0.067 + j * 0.116,
        2.212,
        1.94 - j * 0.138,
        0.128,
        0.74 - j * 0.189,
      );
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
  // Downstream faces of the cutwaters and a dressed arch ring are
  // visible from the bank and in the reflection under the crossing.
  if (stone) {
    for (const side of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        box(
          g,
          j % 2 ? rock : lime,
          side * 3.58,
          -0.212 - j * 0.388,
          0,
          1.33,
          0.374,
          3.94,
        );
      }
      for (let k = -9; k <= 9; k++) {
        const a = (k * pi) / 19;
        const p = group(
          g,
          3.05 * sin(a),
          -0.917 + 0.651 * cos(a),
          1.693 * side,
        );
        box(
          p,
          k % 3 ? lime : "#d4aa7f",
          0,
          0,
          0,
          0.49 * cos(a) + 0.043,
          0.478,
          0.38,
        ).rotation.z = -0.22 * sin(a);
      }
    }
  } else {
    for (let i = -11; i <= 11; i++) {
      const plank = group(g, 0.4 * i, 0.002, 0);
      for (let j = 0; j < 3; j++) {
        const x = sin(i * 16 + j * 2.17) * 0.142,
          z = sin(i * 12 + j) * 1.23;
        box(
          plank,
          j === 1 ? "#865332" : "#bf804c",
          x,
          0,
          z,
          0.013,
          0.005,
          0.39 + 0.19 * cos(i * j),
        ).rotation.y = 0.025 * sin(j + i);
      }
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
        cylinder(p, cut, 0, 0.897, 0, 0.112, 0.023, 0.111, 8);
        cylinder(p, oak, 0, 0.91, 0, 0.058, 0.008, 0.055, 8);
        cylinder(p, "#583724", 0, -0.361, 0, 0.139, 0.181, 0.143, 8);
        if (i < 2)
          rod(p, oak, [0, -0.753, 0], [1.074, -0.158, 0], 0.075, 0.071, 6);
        if (i > -2)
          rod(p, oak, [0, -0.753, 0], [-1.074, -0.158, 0], 0.075, 0.071, 6);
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
    if (stone)
      for (let i = -4; i <= 4; i++) {
        box(
          g,
          i % 3 ? lime : "#f6d5ae",
          i * 0.961,
          0.614,
          k * 1.88,
          0.946,
          0.199,
          0.27,
        );
        if (Math.abs(i) % 2 === 1)
          box(g, rock, i * 0.961, 0.761, k * 1.88, 0.096, 0.092, 0.235);
      }
  }
}

export function countryside(scene, blocks, register, { pot, crate, lights }) {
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
    // The west approach has a lamp, backed by the last rail post.
    const end = -4.32;
    cylinder(p, oak, end, 1.63, -1.87, 0.095, 1.65, 0.087, 8);
    for (const y of [1.01, 1.93, 2.32])
      cylinder(p, brass, end, y, -1.87, 0.108, 0.06, 0.108, 8);
    lights.lantern(river.x + end, 1.985, z - 1.79);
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
  lights.flame(group(light, 0, 9.846, 0), 1.712, 1.38, 24, 11);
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
  const bracket = pi + (3 * pi) / 14;
  lights.lantern(
    39 + 1.931 * sin(bracket),
    mill.position.y + 2.07,
    47 + 1.931 * cos(bracket),
    bracket,
  );
  const wheel = group(mill, 0, millAxis, 2.51);
  wheel.name = "Mill sails";
  for (let i = 0; i < 8; i++) {
    const p = group(wheel);
    p.rotation.z = (i * pi) / 4;
    rod(p, oak, [0, 0.025, 0], [0, 3.36, 0], 0.071, 0.039, 7);
    for (const y of [0.58, 2.97, 3.14])
      rod(p, cut, [0, y, 0], [0, y + 0.046, 0], 0.067, 0.064, 8);
    // Billowed linen panels stitched to the spar, with a reinforced foot.
    const cloth = (u, v) => [
      u * v * 1.013,
      0.69 + 2.46 * v - u * v * 0.105,
      0.022 - 0.135 * u + 0.17 * v * sin(pi * u),
    ];
    for (let j = 0; j < 8; j++)
      for (let k = 0; k < 5; k++) {
        const u = k / 5,
          v = j / 8,
          a = cloth(u, v),
          b = cloth(u + 0.2, v),
          c = cloth(u + 0.2, v + 0.125),
          d = cloth(u, v + 0.125);
        faces(p, j === 7 ? (i % 2 ? rust : blue) : k % 2 ? "#f1cb8c" : ivory, [
          a,
          b,
          c,
          c,
          d,
          a,
        ]);
      }
    rod(p, cut, cloth(0, 0), cloth(1, 1), 0.022);
    rod(p, cut, cloth(1, 1), [2.31, 2.31, 0], 0.019);
    rod(p, cut, [0, 3.32, 0], [2.35, 2.35, 0], 0.015);
  }
  rod(wheel, wood, [0, 0, -0.13], [0, 0, 0.146], 0.35, 0.279, 12);
  rod(wheel, brass, [0, 0, 0.15], [0, 0, 0.193], 0.259, 0.23, 12);
  egg(wheel, oak, 0, 0, 0.197, 0.129, 0.129, 0.081);
  batch(wheel);
  updates.push((t) => (wheel.rotation.z = -0.394 * t + 0.103 * sin(t * 0.7)));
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
        coil(g, 0, 1.069, 0.47, 0.26);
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
    cylinder(g, "#493029", 0, 0.055, 0, 0.694, 0.123, 0.66, 14);
    for (let i = 0; i < 7; i++) {
      const log = group(g, 0, 0.157 + 0.026 * i, 0, i * 2.41);
      rod(
        log,
        i % 2 ? "#41281f" : "#693826",
        [0, 0, -0.591],
        [0, 0, 0.571],
        0.107,
        0.092,
        8,
      );
      for (const side of [-1, 1]) {
        rod(
          log,
          "#ae643a",
          [0, 0, side * 0.554],
          [0, 0, side * 0.599],
          0.082,
          0.081,
          8,
        );
        rod(
          log,
          "#744128",
          [0, 0, side * 0.598],
          [0, 0, side * 0.603],
          0.05,
          0.046,
          8,
        );
      }
    }
  });
  blocks.push([95, 35.81, 1.11]);
  lights.flame(
    group(scene, 95, terrainY(95, 35.81) + 0.223, 35.81),
    1.21,
    1.04,
    11.9,
    7.82,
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
