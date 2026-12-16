import { worksites } from "./worksites.mjs";
import { market } from "./market.mjs";
import * as T from "three";
import {
  group,
  box,
  egg,
  profile,
  cylinder,
  faces,
  rod,
  line,
  batch,
  pi,
  tau,
  sin,
  cos,
  dice,
  shadow,
  mesh,
} from "./shapes.mjs";
import { mosaic, frieze, grain } from "./decoration.mjs";
import { citizen } from "./citizen.mjs";
import { ship, ocean, floatBoat, rigSkiff } from "./tide.mjs";
import { residents, fixtures } from "./stories.mjs";
import { pier } from "./travel.mjs";
import { pathfinder, shortestTurn } from "./navigation.mjs";
const sand = "#ebc899",
  red = "#b73d29",
  terra = "#ca603b",
  cream = "#fff0c6",
  oak = "#70402b",
  honey = "#bd7b44",
  wood = "#975731",
  dark = "#45281f",
  slate = "#2e3b40",
  gold = "#e4a039",
  olive = "#879038",
  rnd = dice(16);
function choice(arr) {
  return arr[Math.floor(rnd() * arr.length)];
}
function pot(g, x, y, z, r) {
  const u = group(g, x, y, z, rnd() * tau);
  u.scale.setScalar(r);
  profile(
    u,
    choice([terra, "#dd8145", "#d89353"]),
    [
      [0, 0.48],
      [0.16, 0.53],
      [1.3, 1],
      [1.69, 0.98],
      [2.01, 0.51],
      [2.31, 0.5],
    ],
    13,
  );
  for (const [h, w, d] of [
    [0.19, 0.59, 0.12],
    [1.4, 1.014, 0.19],
    [1.65, 1, 0.052],
    [1.98, 0.62, 0.08],
    [2.32, 0.61, 0.137],
  ])
    cylinder(u, slate, 0, h, 0, w, d, w, 13);
  cylinder(u, dark, 0, 2.391, 0, 0.48, 0.01);
  for (const a of [-1, 1])
    line(
      u,
      terra,
      [
        [0.46 * a, 2.2, 0],
        [0.89 * a, 2.19, 0],
        [1.08 * a, 1.99, 0],
        [0.938 * a, 1.63, 0],
      ],
      0.095,
    );
}
function crate(g, x, y, z, r = 0.86) {
  const p = group(g, x, y, z, (rnd() - 0.5) * 0.32);
  box(p, oak, 0, r / 2, 0, r, r, r);
  for (let i = 0; i < 5; i++)
    box(p, honey, ((i - 2) * r) / 5, r, 0, r * 0.19, 0.026, r);
  for (let a = 0; a < 4; a++) {
    const f = group(p, 0, r / 2, 0, (a * pi) / 2);
    for (let i = 0; i < 5; i++)
      box(
        f,
        i % 2 ? wood : "#a56a37",
        ((i - 2) * r) / 5,
        0,
        0.505 * r,
        r * 0.19,
        r,
        0.023,
      );
    for (let i of [-1, 1]) {
      box(f, honey, i * 0.448 * r, 0, 0.528 * r, 0.084 * r, r, 0.05);
      box(f, honey, 0, 0.448 * r * i, 0.53 * r, 0.84 * r, 0.104 * r, 0.05);
    }
    box(f, honey, 0, 0, 0.547 * r, 0.09 * r, r * 1.08, 0.048).rotation.z = 0.78;
  }
}
function flowers(g, x, y, z, r = 1) {
  for (let i = 0; i < 72; i++) {
    const a = rnd() * tau,
      b = rnd() * 0.56 * r,
      h = rnd() * 0.46 * r;
    egg(
      g,
      choice([
        "#963651",
        "#da2465",
        "#eb4183",
        "#f87d99",
        "#82903e",
        "#606b2d",
      ]),
      x + b * sin(a),
      y + h,
      z + b * cos(a),
      r * (0.062 + rnd() * 0.085),
    );
  }
}
function tree(g, x, z, r) {
  const u = group(g, x, 0, z);
  u.scale.setScalar(r);
  line(
    u,
    oak,
    [
      [0, 0, 0],
      [0.26, 1.1, 0.05],
      [-0.17, 1.94, 0.1],
      [0, 2.86, 0],
    ],
    0.295,
    0.085,
  );
  for (let i = 0; i < 6; i++) {
    const a = i * 2.4,
      b = 1 + rnd() * 0.33,
      h = 2.25 + rnd() * 0.91;
    const X = b * sin(a),
      Z = b * cos(a);
    line(
      u,
      oak,
      [
        [0.02, 1.39, 0.04],
        [X * 0.69, h - 0.8, Z * 0.59],
        [X, h, Z],
      ],
      0.156,
      0.062,
    );
    rod(
      u,
      wood,
      [0, 0.296, 0],
      [0.61 * sin(a), 0.06, 0.61 * cos(a)],
      0.16,
      0.05,
    );
    for (let k = 0; k < 5; k++) {
      const y = rnd() * 0.89;
      const leaf = egg(
        u,
        choice(
          y > 0.38 ? ["#889446", "#959c44", "#acac50"] : ["#515f29", "#647730"],
        ),
        X + rnd() - 0.51,
        h + y,
        Z + rnd() - 0.51,
        0.76,
        0.51,
        0.72,
        true,
      );
      leaf.rotation.y = rnd() * tau;
      for (let j = 0; j < 6; j++) {
        const a = (j * tau) / 6 + 0.14 * k;
        const x = leaf.position.x + sin(a) * 0.648,
          z = leaf.position.z + cos(a) * 0.648;
        egg(
          u,
          j % 2 ? "#849042" : "#9ea155",
          x,
          leaf.position.y + 0.093,
          z,
          0.154,
          0.074,
          0.089,
        ).rotation.y = -a + 0.64;
      }
    }
  }
}
function stall(g, fruit) {
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      cylinder(g, wood, a * 1.43, 1.233, b * 0.658, 0.052, 2.46);
  box(g, oak, 0, 0.418, 0, 2.92, 0.78, 1.36);
  for (let i = 0; i < 17; i++)
    box(
      g,
      i % 2 ? honey : "#b16b39",
      1.36 - 0.17 * i,
      0.43,
      0.687,
      0.158,
      0.78,
      0.036,
    );
  for (let a of [-1, 1]) box(g, honey, 0, 0.885, 0.667 * a, 3.01, 0.156, 0.056);
  for (let i = 0; i < 11; i++) {
    const x = 0.311 * (i - 5),
      c = i % 2 ? cream : fruit ? "#c58732" : red;
    box(g, c, x, 2.523, -0.49, 0.311, 0.042, 1.11).rotation.x = -0.366;
    box(g, c, x, 2.51, 0.502, 0.311, 0.046, 1.096).rotation.x = 0.386;
    box(g, c, x, 2.202, 1.001, 0.311, 0.232, 0.047);
    cylinder(g, c, x, 2.091, 1.001, 0.155, 0.058, 0.155, 10).rotation.x =
      pi / 2;
  }
  rod(g, wood, [-1.86, 2.72, 0], [1.86, 2.72, 0], 0.063);
  for (let i = -1; i <= 1; i++) {
    const t = group(g, i * 0.918, 0.875, 0);
    t.rotation.x = 0.24;
    box(t, oak, 0, 0, 0, 0.895, 0.092, 1.272);
    for (let k of [-1, 1])
      box(t, honey, k * 0.427, 0.023, 0, 0.061, 0.19, 1.29);
    if (fruit) {
      for (let a = 0; a < 40; a++)
        egg(
          t,
          choice(
            [
              ["#a5ac3d", "#708923"],
              ["#ce542a", "#e89729"],
              ["#623058", "#843962"],
            ][i + 1],
          ),
          rnd() * 0.66 - 0.33,
          0.1 + rnd() * 0.123,
          rnd() - 0.5,
          0.104,
        );
    } else
      for (let k = 0; k < 4; k++) {
        const f = group(t, 0, 0.106, 0.406 - 0.274 * k, rnd() * 0.27);
        egg(
          f,
          k % 2 ? "#85b7be" : "#5e8e9a",
          -0.054,
          0,
          0,
          0.327,
          0.084,
          0.106,
          true,
        );
        egg(f, slate, -0.237, 0.071, 0.012, 0.027);
        faces(f, "#68939d", [
          [0.146, 0, 0],
          [0.403, 0.012, -0.141],
          [0.403, 0.015, 0.145],
        ]);
      }
  }
}
function house(g, w, h, d) {
  box(g, "#f5d49f", 0, h / 2, 0, w, h, d);
  box(g, "#ae5030", 0, 0.57, 0, w + 0.048, 1.14, d + 0.047);
  for (const y of [0.17, 1.11, 1.24, h - 0.1])
    box(
      g,
      y === 0.17 ? sand : y === 1.24 ? red : cream,
      0,
      y,
      0,
      w + 0.145,
      y === 0.17 ? 0.34 : 0.089,
      d + 0.145,
    );
  for (const k of [-1, 1]) {
    for (let j = 0; j < 8; j++)
      box(
        g,
        j % 2 ? cream : sand,
        k * (w / 2 - 0.154),
        0.24 + j * 0.482,
        d * 0.5,
        0.39,
        0.468,
        0.23,
      );
  }
  const mid = -w * 0.195;
  const door = group(g, mid, 0, d / 2);
  box(door, dark, 0, 1.5, 0.026, 1.95, 2.95, 0.089);
  for (let j = -4; j <= 4; j++)
    box(
      door,
      j % 2 ? wood : "#91502e",
      j * 0.202,
      1.59,
      0.093,
      0.192,
      2.71,
      0.055,
    );
  for (let k of [-1, 1]) {
    box(door, cream, k * 0.999, 1.62, 0.147, 0.254, 2.94, 0.33);
    box(door, oak, 0, 1.64 + 0.822 * k, 0.133, 1.78, 0.123, 0.055);
    egg(door, gold, k * 0.197, 1.552, 0.162, 0.082);
  }
  box(door, cream, 0, 3.06, 0.142, 2.429, 0.32, 0.42);
  for (let i = 0; i < 3; i++)
    box(
      door,
      i % 2 ? sand : cream,
      0,
      0.085 + 0.17 * i,
      0.517 - i * 0.166,
      3.19 - i * 0.22,
      0.17,
      1.141 - 0.33 * i,
    );
  rod(door, oak, [1.18, 2.84, 0.09], [1.18, 2.84, 1.15], 0.049);
  line(
    door,
    gold,
    [
      [1.18, 2.84, 1.1],
      [1.18, 2.14, 1.1],
      [1.18, 2.14, 0.34],
      [1.18, 2.84, 0.34],
    ],
    0.028,
  );
  for (let k of [-1, 1]) {
    const z = 0.722 + 0.38 * k;
    for (let s of [-1, 1])
      rod(door, gold, [1.18, 2.13, z], [1.18, 1.772, z + s * 0.138], 0.014);
    cylinder(door, gold, 1.18, 1.761, z, 0.105, 0.05, 0.176);
  }
  for (const a of [-1, 1]) {
    const ridge = d * 0.22;
    faces(g, sand, [
      [(w / 2) * a, h, -d / 2],
      [(w / 2) * a, h, d / 2],
      [(w / 2) * a, h + ridge, 0],
    ]);
    // Set the two pitches out from a single ridge. The curved tiles
    // overhang the backing at the eave, so their end caps cannot fight it.
    const pitch = Math.atan2(ridge, d / 2);
    const length = d * 0.59;
    const roof = group(
      g,
      0,
      h + ridge - length * 0.5 * sin(pitch),
      length * 0.5 * cos(pitch) * a,
    );
    roof.rotation.x = pitch * a;
    box(roof, "#923f29", 0, 0, 0.014 * a, w + 0.53, 0.166, length - 0.056);
    const n = Math.floor((w + 0.53) / 0.348);
    for (let i = 0; i <= n; i++)
      cylinder(
        roof,
        choice([terra, "#db7444", "#ce5833"]),
        -w / 2 - 0.26 + (i * (w + 0.52)) / n,
        0.08,
        0,
        0.131,
        length,
        0.134,
        7,
      ).rotation.x = pi / 2;
    for (let j = 1; j < 6; j++)
      box(
        roof,
        "#b44e30",
        0,
        0.093,
        d * 0.102 * (j - 3),
        w + 0.61,
        0.073,
        0.048,
      );
  }
  cylinder(
    g,
    terra,
    0,
    h + d * 0.22 + 0.132,
    0,
    0.163,
    w + 0.91,
    0.163,
    10,
  ).rotation.z = pi / 2;
}
function fountain(g) {
  for (const [y, r, h, c] of [
    [0.13, 1.592, 0.26, sand],
    [0.414, 1.417, 0.473, "#e8c38f"],
    [0.669, 1.509, 0.148, cream],
    [0.75, 1.319, 0.029, "#409c99"],
    [0.943, 0.324, 0.51, sand],
    [1.34, 0.266, 0.38, cream],
    [1.55, 0.714, 0.111, sand],
    [1.612, 0.614, 0.031, "#53b8b5"],
    [1.716, 0.143, 0.21, cream],
  ])
    cylinder(g, c, 0, y, 0, r, h, r, 22);
  for (let i = 0; i < 22; i++) {
    const t = group(g, 0, 0, 0, (i * tau) / 22);
    box(t, i % 2 ? "#f7d69c" : "#f8dfb7", 0, 0.69, 1.412, 0.411, 0.138, 0.241);
    egg(t, "#ce9157", 0, 0.458, 1.404, 0.101, 0.102, 0.037);
  }
}
export function port(scene) {
  const fixed = group(scene),
    backdrop = group(scene),
    blocks = [],
    talk = [],
    occluders = [];
  const wet = ocean(scene),
    boat = ship(scene, -9.85, -1.5, -pi / 2);
  const rig = rigSkiff(boat);
  const longship = ship(scene, -10.7, -7.56, -0.43, 1.58, true);
  const sails = [
    longship,
    ship(scene, -21, -10, 1.48, 1.31, true),
    ship(scene, -18, 20, 1.97, 1.8, true),
    ship(scene, -35, 1, 0.5, 1.45, true),
  ];
  const ao = (x, z, w, d) => shadow(scene, x, 0.013, z, w, d);
  const targets = new Map();
  function register(id, root, info, verbs, extra = {}) {
    const point = [root.position.x, root.position.z];
    const target = { id, root, point, verbs, ...info, ...extra };
    targets.set(id, target);
    root.userData.targetId = id;
    return target;
  }
  register("boat", boat, fixtures.boat, ["board"], { landing: pier });
  function tag(kind, root, extra = {}) {
    const info = fixtures[kind];
    const id = info.verb ? kind : kind + "-" + targets.size;
    return register(id, root, info, info.verb ? ["inspect"] : [], {
      kind,
      ...extra,
    });
  }
  function part(kind, x, z, yaw, paint, w, d) {
    const g = group(scene, x, 0, z, yaw);
    paint(g);
    batch(g);
    const bounds = new T.Box3().setFromObject(g);
    const target = tag(kind, g, { w, d, yaw, bounds });
    occluders.push(target);
    if (w) {
      blocks.push([x, z, w, d]);
      ao(x, z, w * 3, (d || w) * 3);
    }
    return g;
  }
  for (let i = -5; i < 11; i++) {
    const w = 1.15;
    for (let row = 0; row < 28; row++) {
      const x = -5.5 + (i + 5.5) * w,
        z = -11 + (row + 0.5) * 0.86;
      const color = choice([
        "#e0bc90",
        "#e7c79c",
        "#ebcca4",
        "#ddbd95",
        "#f1cea3",
        "#e4c39b",
      ]);
      box(fixed, color, x, -0.097, z, w - 0.012, 0.192, 0.847);
    }
  }
  box(fixed, "#ae8562", 3.7, -0.861, 1.04, 18.4, 1.503, 24.08);
  for (let i = 0; i < 24; i++) {
    box(fixed, cream, -5.474, -0.145, i - 10.5, 0.372, 0.318, 0.98);
    for (let j = 0; j < 3; j++)
      box(
        fixed,
        j === 0 ? "#c59969" : "#977757",
        -5.493,
        -0.526 - j * 0.48,
        i - 10.506,
        0.272,
        0.461,
        0.973,
      );
  }
  for (let i = 0; i < 13; i++)
    box(
      fixed,
      choice([wood, honey, "#aa6d3b"]),
      -5.671 - i * 0.348,
      -0.091,
      -3.6,
      0.331,
      0.182,
      2.26,
    );
  for (let x of [-6.25, -8.234, -9.862])
    for (let z of [-4.72, -2.48]) {
      cylinder(fixed, oak, x, -0.619, z, 0.153, 2.24);
      for (let k = 0; k < 4; k++)
        cylinder(fixed, "#d7aa6b", x, 0.245 + 0.045 * k, z, 0.163, 0.037);
      blocks.push([x, z, 0.335]);
    }
  tag("mosaic", mosaic(scene, 2.189, 1.484));
  for (const [x, z, w, h, d, yaw] of [
    [2.5, -8.59, 9, 4.337, 4.36, 0],
    [10.44, -7.85, 6.782, 3.889, 5.63, 0],
    [10.7, 0.5, 8, 4.148, 4.15, -pi / 2],
    [7.5, 10.49, 9.58, 3.9, 4.31, pi],
    [-3.7, 10.65, 4.02, 3.5, 4.5, pi],
  ]) {
    const u = part(
      "house",
      x,
      z,
      yaw,
      (g) => house(g, w, h, d),
      yaw === -pi / 2 ? d / 2 + 0.24 : w / 2 + 0.24,
      yaw === -pi / 2 ? w / 2 + 0.24 : d / 2 + 0.24,
    );
    const decor = group(u, w * 0.196, 2.66, d / 2 + 0.009);
    frieze(decor, 0, 0, 0, w * 0.457);
  }
  blocks.push(
    [0.725, -5.91, 1.89, 0.829],
    [5.6, 7.96, 1.96, 0.87],
    [9.049, -4.91, 1.86, 1.26],
    [8.43, 2.074, 1.36, 1.68],
  );
  for (const [x, z, yaw, f] of [
    [-3.978, 1.411, 1.22, false],
    [6.72, 5.848, -2.85, true],
  ])
    part(
      f ? "fruit" : "fish",
      x,
      z,
      yaw,
      (g) => stall(g, f),
      f ? 1.91 : 1.364,
      f ? 1.23 : 1.956,
    );
  for (const [x, z, r] of [
    [-4.17, 7.15, 0.86],
    [6.735, -4.18, 1.16],
    [1.01, 10.3, 1.35],
    [-3.449, -9.26, 1.08],
    [7.727, 3.888, 0.91],
  ])
    part("tree", x, z, 0, (g) => tree(g, 0, 0, r), 0.686);
  for (const [x, z, r, bloom] of [
    [-4.874, 3.54, 0.4, true],
    [-3.51, 3.33, 0.277],
    [-4.76, -0.772, 0.31],
    [-1.813, -5.83, 0.394, true],
    [-1.179, -5.634, 0.292],
    [2.849, -5.669, 0.355],
    [3.63, -5.708, 0.507, true],
    [4.541, -5.677, 0.318],
    [7.53, -2.482, 0.476, true],
    [7.37, -1.776, 0.28],
    [4.03, 6.43, 0.385, true],
    [2.848, 7.834, 0.351],
    [-1.477, 7.588, 0.462, true],
  ]) {
    part(
      bloom ? "flowers" : "pot",
      x,
      z,
      0,
      (g) => {
        pot(g, 0, 0, 0, r);
        if (bloom) flowers(g, 0, r * 2.31, 0, r * 2.91);
      },
      r + 0.2,
    );
  }
  for (const [x, z, count] of [
    [-4.232, -6.282, 2],
    [-3.138, -6.383, 1],
    [-4.675, -5.34, 1],
    [-4.581, -1.624, 1],
    [4.453, 5.537, 1],
    [-3.55, 4.629, 2],
    [7.849, 0.11, 2],
  ]) {
    part(
      "crate",
      x,
      z,
      0,
      (g) => {
        for (let i = 0; i < count; i++) crate(g, 0, i * 0.876, 0);
      },
      0.714,
      0.714,
    );
  }
  const fx = 4.559,
    fz = -1.83;
  const spring = group(scene, fx, 0, fz);
  fountain(spring);
  blocks.push([fx, fz, 1.799]);
  ao(fx, fz, 5.15);
  const drops = [];
  const finial = group(spring, 0, 1.688, 0, -0.831);
  // Bronze dolphin balanced on its tail.
  const bronze = "#347c74",
    patina = "#65aca0";
  line(
    finial,
    bronze,
    [
      [0.146, 0.02, -0.19],
      [0.096, 0.198, -0.22],
      [0, 0.391, -0.198],
      [-0.06, 0.516, -0.036],
      [-0.07, 0.522, 0.164],
      [-0.048, 0.424, 0.28],
    ],
    0.088,
    0.161,
  );
  egg(finial, bronze, -0.069, 0.447, 0.279, 0.153, 0.147, 0.181, true);
  rod(
    finial,
    patina,
    [-0.062, 0.408, 0.303],
    [-0.059, 0.314, 0.547],
    0.081,
    0.037,
  );
  for (let a of [-1, 1]) {
    egg(finial, gold, a * 0.123 - 0.059, 0.454, 0.342, 0.018);
    faces(finial, bronze, [
      [a * 0.096 - 0.059, 0.491, 0.2],
      [a * 0.351, 0.321, -0.048],
      [a * 0.101, 0.428, 0.015],
    ]);
  }
  faces(finial, bronze, [
    [-0.067, 0.562, 0.164],
    [0, 0.801, -0.213],
    [-0.045, 0.572, -0.113],
  ]);
  for (let i = 0; i < 8; i++) {
    const stream = group(spring, 0, 0, 0, (tau * i) / 8);
    line(
      stream,
      "#9be8e4",
      Array.from({ length: 9 }, (_, j) => [
        0,
        1.632 - 0.873 * (j / 8) ** 2,
        0.631 + (0.487 * j) / 8,
      ]),
      0.027,
      0.014,
    );
    for (let j = 0; j < 3; j++) {
      const t = (i * tau) / 8 + j * 0.07;
      const m = mesh(
        scene,
        new T.IcosahedronGeometry(0.045, 0),
        new T.MeshBasicMaterial({ color: "#d4ffef" }),
        fx + sin(t) * 1.118,
        0.768,
        fz + cos(t) * 1.118,
      );
      drops.push(m);
    }
  }
  batch(spring);
  const water = tag("fountain", spring, {
    bounds: new T.Box3().setFromObject(spring),
  });
  occluders.push(water);
  // Distant headlands beyond the navigable bay
  for (let i = 0; i < 72; i++) {
    const t = (i * tau) / 72,
      r = 49 + rnd() * 7;
    const x = r * cos(t),
      z = r * sin(t),
      h = 3 + rnd() * 9;
    egg(backdrop, choice(["#778166", "#b4a173", "#868454"]), x, -1, z, 8, h, 9);
  }
  for (const [x, z] of [
    [-28, -17],
    [-31, 23],
    [19, -18],
    [17, 17],
    [-7, 26],
    [4, -24],
  ]) {
    egg(backdrop, "#b0976f", x, -1.6, z, 7.39, 3.26, 6, true);
    for (let i = 0; i < 9; i++)
      egg(
        backdrop,
        choice(["#65723e", "#4a5b3b", "#576631"]),
        x + rnd() * 6 - 3,
        1.83,
        z + rnd() * 5 - 2.5,
        0.41,
        2 + rnd() * 2,
        0.453,
        true,
      );
  }
  batch(backdrop);
  batch(fixed);
  grain(fixed.children[0].material);
  function local(x, z, yaw, name, config, walk = 0) {
    const npc = citizen(scene, { outfit: 1, ...config });
    npc.root.position.set(x, 0, z);
    npc.root.rotation.y = yaw;
    const obj = register(name, npc.root, residents[name], ["talk"], {
      ...npc,
      name,
      x,
      z,
      yaw,
      walk,
      phase: rnd() * 6,
    });
    talk.push(obj);
    if (!walk && !["Nikos", "Bion", "Ione", "Damaris"].includes(name))
      blocks.push([x, z, 0.414]);
    return obj;
  }
  local(-2.363, 1.7, 1.419, "Thaleia", {
    form: 1,
    build: 2,
    face: 1,
    style: 2,
    cloth: 3,
    scarf: 1,
    outfit: 3,
    shoes: 2,
  });
  local(-0.32, 2.485, -1.94, "Doros", {
    build: 0,
    face: 3,
    style: 4,
    beard: 1,
    hair: 1,
    cloth: 1,
    outfit: 4,
  });
  local(-5.013, -4.719, 0.9, "Nikos", {
    skin: 2,
    face: 2,
    beard: 2,
    style: 1,
    cloth: 4,
    shoes: 1,
  });
  local(2.617, -4.89, -0.277, "Lysias", {
    build: 2,
    face: 2,
    skin: 3,
    style: 1,
    beard: 3,
    scarf: 2,
    outfit: 2,
    shoes: 1,
  });
  local(6.01, 4.326, -2.479, "Ione", {
    form: 1,
    style: 5,
    skin: 4,
    cloth: 7,
    scarf: 4,
    outfit: 3,
  });
  local(6.491, -1.19, -1.64, "Myrto", {
    form: 1,
    face: 3,
    style: 2,
    hair: 4,
    cloth: 5,
    outfit: 4,
    shoes: 2,
  });
  local(
    -0.834,
    -3.6,
    1.55,
    "Bion",
    { beard: 2, hair: 2, build: 0, cloth: 2 },
    0,
  );
  local(
    1.82,
    4.825,
    1.55,
    "Kore",
    { style: 3, hair: 1, skin: 3, form: 1, cloth: 6, face: 1, shoes: 2 },
    1.85,
  );
  const landlady = local(1.12, 8.08, pi, "Damaris", {
    form: 1,
    build: 2,
    style: 4,
    hair: 4,
    skin: 2,
    cloth: 3,
    scarf: 1,
    outfit: 4,
  });
  landlady.landing = [1.16, 6.35];
  const ritual = market(scene, blocks, occluders, register, targets);
  const kitten = group(scene, -2.4, 0, 3.326, 0.383);
  egg(kitten, "#c06427", 0, 0.196, 0, 0.114, 0.115, 0.262, true);
  for (const a of [-1, 1]) {
    for (let k of [-1, 1])
      rod(
        kitten,
        "#e99550",
        [0.066 * a, 0.174, 0.147 * k],
        [0.072 * a, 0.012, 0.158 * k],
        0.046,
        0.031,
      );
  }
  line(
    kitten,
    "#b75520",
    [
      [0, 0.2, -0.199],
      [0, 0.247, -0.399],
      [0.057, 0.473, -0.458],
      [0.142, 0.482, -0.421],
    ],
    0.038,
    0.027,
  );
  batch(kitten);
  const catHead = group(kitten, 0, 0.305, 0.177);
  egg(catHead, "#e88b34", 0, 0.023, 0.019, 0.118, 0.112, 0.111, true);
  for (const a of [-1, 1]) {
    cylinder(
      catHead,
      a > 0 ? "#c66527" : "#468098",
      a * 0.071,
      0.126,
      0,
      0.053,
      0.119,
      0.003,
      5,
    );
    egg(
      catHead,
      "#f7c284",
      a * 0.029,
      -0.008,
      0.118,
      0.042,
      0.037,
      0.031,
      true,
    );
    egg(catHead, "#ffe986", a * 0.049, 0.039, 0.111, 0.022, 0.024, 0.012, true);
    egg(catHead, slate, a * 0.049, 0.039, 0.121, 0.009, 0.023, 0.005, true);
    for (const j of [-1, 1])
      rod(
        catHead,
        "#ebddae",
        [a * 0.034, -0.015, 0.143],
        [a * 0.152, j * 0.021, 0.175],
        0.002,
      );
  }
  egg(catHead, "#723b33", 0, 0.007, 0.15, 0.017, 0.012, 0.009);
  batch(catHead);
  const stolen = group(catHead);
  egg(stolen, "#94b2b0", 0.019, -0.052, 0.133, 0.184, 0.049, 0.048, true);
  egg(stolen, slate, -0.107, -0.039, 0.167, 0.009);
  for (const a of [-1, 1])
    egg(
      stolen,
      "#50808c",
      0.197,
      -0.052 + 0.025 * a,
      0.132,
      0.048,
      0.027,
      0.013,
    ).rotation.z = a * 0.65;
  batch(stolen);

  talk.push(
    register("cat", kitten, residents.cat, ["talk", "pet"], {
      height: 0.51,
      reach: 0.79,
      yaw: 0.383,
    }),
  );
  blocks.push([-2.4, 3.326, 0.36]);
  const sites = worksites(scene, register, targets, blocks);
  const cat = targets.get("cat");
  cat.z = 3.326;
  cat.animate = (t) => {
    const fed = sites.fed;
    stolen.visible = !fed;
    catHead.rotation.x = fed ? 0.46 + 0.14 * sin(t * 5) : 0.07 * cos(t * 2);
  };

  return {
    sites,
    boat,
    talk,
    targets,
    occluders,
    ritual,
    nav: pathfinder(blocks),
    animate(t, dt, speed, aboard, focus, player) {
      rig(t, dt, aboard);
      for (const b of [boat, ...sails]) floatBoat(b, t);
      wet(t, boat, speed);
      for (const [i, m] of drops.entries())
        m.position.y = 0.743 + 0.134 * Math.abs(sin(t * 4.48 + i));
      for (const n of talk) {
        if (n.directed) continue;
        const pos = n.root.position,
          prev = pos.x;
        const held = n.id === focus;
        const near = Math.hypot(player.x - pos.x, player.z - pos.z);
        let heading = n === cat && sites.fed ? 1.376 : n.yaw;
        if (n.walk) {
          if (!held) {
            const x = n.x + n.walk * sin((n.phase + dt) * 0.543);
            const gap = Math.hypot(player.x - x, player.z - pos.z);
            if (gap > 0.63 || gap > near || !n.started) {
              n.phase += dt;
              pos.x = x;
              n.started = true;
            }
          }
          n.point[0] = pos.x;
          heading = (pi / 2) * Math.tanh(12 * cos(n.phase * 0.543));
        }
        if (held && near < 2.7)
          heading = Math.atan2(player.x - pos.x, player.z - pos.z);
        n.root.rotation.y +=
          shortestTurn(n.root.rotation.y, heading) * (1 - Math.exp(-10 * dt));
        n.animate?.(t + n.z, dt, Math.abs(prev - pos.x), false, n.greet > t);
      }
    },
  };
}
