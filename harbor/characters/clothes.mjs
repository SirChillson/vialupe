import { mantle } from "./drapery.mjs";
import { group, egg, box, tau, sin, cos, clamp } from "../shapes.mjs";
import {
  section,
  loft,
  ribbon,
  leather,
  dark,
  brass,
  light,
  tint,
  finish,
  sweep,
} from "./sculpt.mjs";

function belt(g, { fit }) {
  const { waist: w, depth: d } = fit;
  section(
    g,
    dark,
    [
      [0.066, w * 1.108, d * 1.031, 0, 0, 0.7],
      [0.078, w * 1.124, d * 1.05],
      [0.125, w * 1.114, d * 1.041],
      [0.134, w * 1.095, d * 1.041, 0, 0, 1.3],
    ],
    18,
  );
  const buckle = group(g, -0.012, 0.099, d * 1.066, -0.054);
  buckle.scale.setScalar(0.834);
  for (const a of [-1, 1]) {
    box(buckle, brass, 0, a * 0.029, 0, 0.092, 0.011, 0.012);
    box(buckle, brass, a * 0.042, 0, 0, 0.012, 0.059, 0.012);
    box(
      buckle,
      a > 0 ? light : leather,
      a * 0.071,
      0,
      -0.009,
      0.01,
      0.062,
      0.019,
    );
  }
  box(buckle, light, 0.024, 0, 0.009, 0.044, 0.007, 0.008);
  for (let j = 0; j < 3; j++) {
    const u = 0.46 + 0.122 * j;
    egg(g, brass, sin(u) * w * 1.124, 0.106, cos(u) * d * 1.055, 0.0058);
  }
}
function satchel(g, { fit, look }) {
  const { waist: w, shoulder, depth: d } = fit;
  const bx = w + 0.054,
    bz = d * 0.741;
  for (const a of [-1, 1]) {
    const lift = look.form && a > 0 ? 0.035 : 0;
    const path = [
      [-shoulder * 0.679, 0.59, d * 0.756],
      [-shoulder * 0.51, 0.452, d * 0.994 + lift],
      [-shoulder * 0.21, 0.361, d * 1.14 + lift],
      [-0.003, 0.298, d * 1.15 + lift * 0.48],
      [w * 0.41, 0.223, d * 1.126],
      [w * 0.748, 0.163, d * 1.055],
      ...(a > 0
        ? [
            [bx - 0.026, 0.122, bz + 0.019],
            [bx + 0.009, 0.087, bz + 0.014],
          ]
        : [
            [w * 0.952, 0.128, d * 0.58],
            [w * 1.104, 0.108, d * 0.29],
            [w * 1.122, 0.097, -d * 0.17],
            [bx - 0.012, 0.074, -bz + 0.032],
          ]),
    ];
    ribbon(
      g,
      leather,
      path.map(([x, y, z], i) =>
        [-1, -0.84, 0.84, 1].map((k, j) => [
          x + k * (i > 5 ? 0.009 : 0.021) * fit.arm ** 0.32,
          y + k * (i > 5 ? 0.021 : 0.014) * fit.arm ** 0.32,
          (z + (j === 1 || j === 2 ? 0.017 : 0.014) - (a < 0 ? 0.019 : 0)) * a,
          [0.41, 0.94, 0.76, 0.35][j],
        ]),
      ),
    );
  }
  const bag = group(g, bx, -0.007, bz, 1.196);
  bag.rotation.z = 0.19;
  bag.scale.set(0.744 * fit.arm ** 0.37, 1.072, 0.75 * fit.arm ** 0.44);
  for (let i = -4; i <= 4; i++)
    box(
      bag,
      tint(leather, 1.71),
      i * 0.021,
      0.011,
      0.077 - 0.017 * Math.abs(i / 4) ** 1.7,
      0.009,
      0.003,
      0.004,
    );
  for (const x of [-0.024, 0.024])
    box(bag, brass, x, 0.119, 0.034, 0.005, 0.055, 0.008);
  for (const y of [0.092, 0.147])
    box(bag, light, 0, y, 0.034, 0.051, 0.006, 0.008);
  box(bag, leather, 0, 0.12, 0.027, 0.043, 0.062, 0.014);
  bag.rotation.x = -0.066;
  section(
    bag,
    dark,
    [
      [-0.104, 0.086, 0.038],
      [-0.087, 0.121, 0.057],
      [0.058, 0.117, 0.057],
      [0.089, 0.105, 0.041],
    ],
    10,
  );
  section(
    bag,
    leather,
    [
      [-0.013, 0.106, 0.048, 0, 0.021, 0.7],
      [0.012, 0.125, 0.057, 0, 0.019],
      [0.084, 0.121, 0.055, 0, 0.016, 1.12],
      [0.101, 0.104, 0.044, 0, 0.004],
    ],
    10,
  );
  box(bag, dark, 0, -0.019, 0.076, 0.041, 0.11, 0.014);
  box(bag, brass, 0, -0.026, 0.084, 0.038, 0.031, 0.009);
  box(bag, light, 0, -0.023, 0.088, 0.025, 0.014, 0.006);
  for (const a of [-1, 1]) egg(bag, brass, a * 0.089, 0.017, 0.058, 0.006);
}
function cloth(g, { colors, fit, look, clothing }) {
  const { cloth: c, skin } = colors,
    { arm, waist: w, shoulder: q, depth: d, neck } = fit;
  // Fold ridges fan from the waist towards the shoulder seam.
  section(
    g,
    c,
    [
      [0.081, w * 0.98, d * 0.964, 0, 0, 0.64],
      [0.125, w * 1.072, d * 1.032, 0, 0, 0.66],
      [0.158, w * 1.18, d * 1.11, 0, 0, 1.045],
      [0.198, w * 1.092, d * 1.074],
      [0.248, w * 1.039, d * 1.035],
      [0.341, q * 0.918, d * 1.099, 0, 0.01],
      [0.424, q, d * 1.126, 0, look.form ? 0.028 : 0.008],
      [0.512, q * 1.036, d],
      [0.572, q * 0.886, d * 0.836, 0, -0.003, 0.9],
      // Plain tunics taper into the neck on each build.
      clothing.neck
        ? [0.612, 0.107, 0.101, 0, -0.002, 0.74]
        : [0.608, 0.104 * fit.head, 0.09 * fit.head, 0, -0.006, 0.8],
    ],
    18,
    ([x, y, z, k], t, j, i) => {
      const pinch = [0, 0, 1, 0.882, 0.81, 0.54, 0.36, 0.23, 0.3, 0][j];
      const factor =
        sin(7 * t + j * 1.12) * 0.084 + sin(5 * t - j * 0.42) * 0.066;
      return [
        x * (1 + pinch * factor),
        y + pinch * (sin(t * 3 + j) * 0.026 + cos(t * 5) * 0.016),
        z * (1 + pinch * factor),
        k * (1 + pinch * factor * 2.82) * (j === 7 ? 0.7 : j === 6 ? 0.86 : 1),
      ];
    },
  );
  section(
    g,
    skin,
    [
      [0.537, 0.102, 0.098, 0, 0, 0.71],
      [0.608, 0.106 * fit.head, 0.092 * fit.head, 0, -0.006, 0.86],
      [0.65 + neck, 0.085 * fit.head, 0.085 * fit.head, -0.014, 0.013, 0.56],
      [0.705 + neck, 0.08 * fit.head, 0.085 * fit.head, -0.014, 0.014, 0.51],
    ],
    12,
    ([x, y, z, k], a, j) => [
      x,
      y,
      z,
      k * (0.91 + 0.14 * cos(4 * a + j * 0.65)),
    ],
  );
  if (clothing.top === "apron") {
    const rows = [
      [0.086, w * 0.854, d * 1.047],
      [0.154, w * 0.921, d * 1.117],
      [0.251, w * 0.866, d * 1.183],
      [0.435, q * 0.55, d * 1.157],
      [0.473, q * 0.49, d * 1.136],
    ];
    ribbon(
      g,
      leather,
      rows.map(([y, x, z]) =>
        [-1, -0.54, 0, 0.54, 1].map((u) => [
          u * x,
          y,
          z * (1 - 0.285 * u * u) +
            (y < 0.2 ? 0.006 : look.form ? 0.042 : 0.014),
        ]),
      ),
    );
    for (let a of [-1, 1]) {
      sweep(g, dark, [
        [
          a * q * 0.475,
          0.426,
          d * 1.022 + (look.form ? 0.044 : 0.018),
          0.021,
          0.009,
        ],
        [a * q * 0.52, 0.515, d * 0.935, 0.021, 0.008],
        [a * q * 0.55, 0.573, d * 0.71, 0.021, 0.008],
        [a * q * 0.56, 0.604, 0, 0.021, 0.009],
        [a * q * 0.55, 0.573, -d * 0.75, 0.021, 0.009],
        [a * q * 0.52, 0.51, -d * 0.93, 0.021, 0.009],
        [a * q * 0.503, 0.404, -d * 1.026, 0.021, 0.009],
        [a * w * 0.651, 0.251, -d * 0.91, 0.021, 0.009],
        [a * w * 0.722, 0.108, -d * 0.847, 0.021, 0.009],
      ]);
      egg(
        g,
        brass,
        a * q * 0.375,
        0.447,
        d * 0.977 + (look.form ? 0.048 : 0.029),
        0.009,
      );
    }
  }
}
function scarf(g, { fit, colors, clothing }) {
  const { shoulder: w, depth: d } = fit,
    { scarf: r } = colors;
  // The neck opening dips in front and overlaps the shoulder seam on
  // both sides. The mantle is tucked into the lower edge of this collar.
  section(
    g,
    tint(r, 0.92),
    [
      [0.518, w * 0.79, d * 1.07, 0, -0.015, 0.52],
      [0.565, w * 0.941, d * 1.194, 0, -0.012, 0.87],
      [0.617, w * 0.901, d * 1.183, 0, -0.015, 0.93],
      [0.641, w * 0.74, d * 1.052, 0, -0.006, 1.06],
      [0.642, 0.089 * fit.head, 0.094 * fit.head, 0, -0.002, 0.81],
    ],
    20,
    ([x, y, z, k], a, j) => [
      x,
      y - 0.021 * cos(a) + 0.009 * sin(3 * a + j * 0.5),
      z,
      k,
    ],
  );
  // A closed, shawl-shaped tube. The lower fold sags over the sternum,
  // while the upper fold crosses it at an angle and rises at the nape.
  const height = clothing.neck === "sash" ? 0.62 : 1;
  const rings = [
    // distance from the neck, drop, lift on the clasp side, light
    [0.63, 0.063, 0.01, 0.5],
    [0.88, 0.153, 0.022, 0.61],
    [1, 0.169, 0.018, 0.74],
    [1.04, 0.133, 0.02, 1.11],
    [0.989, 0.109, 0.003, 0.86],
    [0.968, 0.116, -0.031, 0.52],
    [1.017, 0.079, -0.04, 0.93],
    [0.936, 0.049, -0.04, 1.16],
    [0.834, 0.045, -0.023, 0.82],
    [0.821, 0.023, 0.018, 0.92],
    [0.776, 0.005, 0.018, 1.17],
    [0.69, 0.003, 0.01, 0.79],
    [0, 0.032, 0, 0.49],
    [0, 0.086, 0, 0.47],
  ].map(([radius, drop, slant, k], j) =>
    Array.from({ length: 24 }, (_, i) => {
      const angle = (i * tau) / 24,
        x = sin(angle),
        z = cos(angle);
      const front = Math.max(0, z),
        back = Math.max(0, -z);
      const wave =
        sin(5 * angle + j * 0.31) * 0.029 + 0.032 * cos(3 * angle + j * 0.5);
      const r = radius * (1 + wave);
      const t =
        0.642 +
        0.041 * x ** 6 +
        0.046 * back +
        0.014 * sin(3 * angle + 0.25) +
        0.009 * cos(6 * angle);
      const y =
        t +
        slant * x * front * 1.43 -
        drop * height * (0.376 + 0.82 * front ** 3);
      const width = radius ? w * r * 1.067 : fit.head * 0.078;
      const depth = radius ? d * r * (1.364 + 0.063 * front) : fit.head * 0.079;
      return [x * width, y, z * depth, k * (0.938 + wave * 2)];
    }),
  );
  loft(g, r, [...rings, rings[0]], { cap: false });
  if (clothing.neck === "shawl") {
    // Short, doubled ends emerge at the brooch and turn round the left shoulder.
    for (const a of [-1, 1]) {
      ribbon(
        g,
        tint(r, a === 1 ? 0.96 : 0.68),
        [0, 0.17, 0.45, 0.78, 1].map((f) =>
          [-1, -0.64, -0.21, 0.25, 0.74, 1].map((u, j) => [
            w * (0.731 + f * 0.209) + (0.009 + 0.056 * f) * u + a * 0.022 * f,
            0.563 - f * (a === 1 ? 0.185 : 0.231) + 0.008 * u,
            d * (1.024 - 0.134 * f) +
              0.003 +
              0.063 * Math.min(1, 3 * f) +
              f * (a * 0.018 + 0.025 * cos(6 * u + 0.91 * f)),
            [0.73, 1.09, 0.9, 0.64, 0.96, 0.77][j],
          ]),
        ),
      );
    }
  }
  const pin = group(g, w * 0.754, 0.563, d * 1.082 + 0.037, 0.747);
  // Bind the hanging ends into the folds underneath the pin.
  egg(
    g,
    tint(r, 0.844),
    w * 0.674,
    0.567,
    d * 0.924,
    0.053,
    0.045,
    0.039,
    true,
  );
  const scale = clamp(w / 0.29, 0.78, 1.17);
  pin.scale.set(scale, scale, scale * 0.72);
  pin.rotation.x = -0.245;
  egg(pin, dark, 0, 0, 0, 0.054, 0.057, 0.024, true);
  egg(pin, brass, 0, 0, 0.008, 0.049, 0.052, 0.025, true);
  egg(pin, light, -0.004, 0.004, 0.018, 0.039, 0.041, 0.022, true);
  egg(pin, brass, -0.004, 0.002, 0.021, 0.033, 0.035, 0.022, true);
  for (let j = 0; j < 10; j++)
    egg(
      pin,
      light,
      0.024 * sin((j * tau) / 10),
      0.024 * cos((j * tau) / 10),
      0.037,
      0.003,
    );
}
export function dress(torso, data) {
  const { clothing, colors, fit } = data;
  finish(torso, clothing.top, (g) => {
    cloth(g, data);
    belt(g, data);
    if (clothing.bag) satchel(g, data);
    if (clothing.neck) scarf(g, data);
  });
  if (clothing.neck === "mantle") return mantle(torso, data);
  if (!clothing.neck) return () => {};
  const tail = group(torso, fit.shoulder * 0.55, 0.617, -fit.depth * 0.99);
  finish(tail, "Scarf ends", (g) => {
    for (const a of [1, -1]) {
      const path = [0, 0.22, 0.63, 0.87, 1].map((f) =>
        [-1, -0.64, -0.18, 0.27, 0.74, 1].map((u, i) => [
          (0.045 + 0.013 * f) * u - 0.057 * f + a * 0.017 * f,
          -f * (a === 1 ? 0.224 : 0.183) - 0.022 * u * f,
          -0.008 - 0.082 * f + 0.019 * cos(u * 6 + f) + a * 0.012,
          i % 2 ? 0.81 : 1,
        ]),
      );
      ribbon(g, tint(colors.scarf, a > 0 ? 0.71 : 1.04), path);
    }
  });
  return (t, m, r, cycle, weight) => {
    tail.rotation.x =
      0.068 +
      0.159 * m +
      0.241 * r +
      0.044 * sin(t * 3.2 + cycle) * (0.45 + 0.55 * m);
    tail.rotation.z = 0.044 * weight * m;
  };
}
