import {
  group,
  egg,
  box,
  faces,
  pi,
  tau,
  sin,
  cos,
  clamp,
} from "../shapes.mjs";
import {
  section,
  ribbon,
  loft,
  leather,
  dark,
  brass,
  light,
  tint,
  finish,
  sweep,
  sat,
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
  const buckle = group(g, -0.022, 0.099, d * 1.057, -0.054);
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
  for (const a of [-1, 1]) {
    const lift = look.form && a > 0 ? 0.035 : 0;
    const path = [
      [-shoulder * 0.679, 0.59, d * 0.756],
      [-shoulder * 0.51, 0.452, d * 0.994 + lift],
      [-shoulder * 0.21, 0.361, d * 1.14 + lift],
      [-0.003, 0.298, d * 1.125 + lift * 0.48],
      [w * 0.41, 0.223, d * 1.076],
      [w * 0.748, 0.163, d * 0.936],
      [w * 1.086, 0.09, d * 0.588],
      [w * 1.26, 0.052, d * 0.48],
    ];
    ribbon(
      g,
      leather,
      path.map(([x, y, z], i) =>
        [-1, -0.84, 0.84, 1].map((k, j) => [
          x + k * 0.024,
          y + k * 0.018,
          (z + (j === 1 || j === 2 ? 0.02 : 0.015)) * a,
          [0.41, 0.94, 0.76, 0.35][j],
        ]),
      ),
    );
  }
  const bag = group(g, w * 1.282, -0.015, d * 0.63, 1.07);
  bag.rotation.z = 0.13;
  bag.scale.set(0.878, 1.05, 0.92);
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
    box(bag, brass, x, 0.123, 0.034, 0.005, 0.064, 0.008);
  for (const y of [0.092, 0.154])
    box(bag, light, 0, y, 0.034, 0.051, 0.006, 0.008);
  box(bag, leather, 0, 0.125, 0.027, 0.043, 0.074, 0.014);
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
  const { cloth: c, skin, scarf } = colors,
    { arm, waist: w, shoulder: q, depth: d, neck } = fit;
  // Fold ridges fan from the waist towards the shoulder seam.
  section(
    g,
    c,
    [
      [0.081, w * 0.98, d * 0.964, 0, 0, 0.64],
      [0.127, w * 1.038, d * 0.99, 0, 0, 0.66],
      [0.158, w * 1.19, d * 1.11, 0, 0, 1.045],
      [0.198, w * 1.092, d * 1.074],
      [0.248, w * 1.039, d * 1.035],
      [0.341, q * 0.918, d * 1.099, 0, 0.01],
      [0.424, q, d * 1.126, 0, look.form ? 0.028 : 0.008],
      [0.512, q * 1.036, d],
      [0.572, q * 0.886, d * 0.836, 0, -0.003, 0.9],
      [0.612, 0.107, 0.101, 0, -0.002, 0.74],
    ],
    22,
    ([x, y, z, k], t, j, i) => {
      const pinch = [0, 0, 1, 0.882, 0.81, 0.54, 0.36, 0.23, 0.3, 0][j];
      const factor =
        sin(7 * t + j * 1.12) * 0.084 + sin(5 * t - j * 0.42) * 0.066;
      return [
        x * (1 + pinch * factor),
        y + pinch * (sin(t * 3 + j) * 0.021 + cos(t * 5) * 0.013),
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
      [0.608, 0.093 * fit.head, 0.092 * fit.head, 0, -0.006, 0.86],
      [0.65 + neck, 0.076 * fit.head, 0.076 * fit.head, -0.014, 0.013, 0.56],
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
  if (!clothing.neck)
    section(
      g,
      scarf,
      [
        [0.58, 0.175, 0.143],
        [0.6, 0.139, 0.122],
        [0.614, 0.101, 0.099],
      ],
      14,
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
        [a * 0.126, 0.577, d * 0.866, 0.021, 0.008],
        [a * 0.114, 0.61, -0.072, 0.021, 0.009],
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
  // The wrap fits over the neck and supports the two asymmetric folds.
  section(
    g,
    tint(r, 0.93),
    [
      [0.467, w * 0.28, d * 1.26, 0, 0, 0.66],
      [0.52, w * 0.854, d * 1.29],
      [0.589, w * 0.943, d * 1.154],
      [0.621, w * 0.67, d * 0.98],
      [0.63, 0.097, 0.097],
    ],
    16,
    ([x, y, z, k], a, j) => [
      x,
      y +
        (1 - j / 5) *
          (0.035 * (1 - cos(a)) - 0.025 * sin(a) + 0.013 * sin(3 * a + j)),
      z * (1 + 0.064 * sin(5 * a + j)),
      k * (0.83 + 0.19 * sin(5 * a - j)),
    ],
  );
  // Two unequal folded lengths crossing the chest.
  for (let a of [-1, 1]) {
    const layer = group(g);
    const path = [
      [-0.91, 0.568, 0.638],
      [-0.64, 0.526, 1.095],
      [-0.297, 0.482, 1.324],
      [0.045, 0.456, 1.403],
      [0.406, 0.485, 1.301],
      [0.788, 0.548, 0.941],
      [0.978, 0.597, 0.49],
      [0.852, 0.621, -0.134],
      [0.578, 0.616, -0.988],
      [0.07, 0.606, -1.151],
      [-0.562, 0.609, -1.038],
      [-0.858, 0.604, -0.63],
      [-0.91, 0.568, 0.638],
    ];
    const band = path.map(([x, y, z], i) => {
      const inside = z < 0;
      const lift = a === 1 ? -0.024 * x + 0.003 : 0.021 * x + 0.046;
      const wt = a === 1 ? 1 : 0.873,
        high =
          0.055 * (inside ? 0.52 : 1) * (clothing.neck === "sash" ? 0.56 : 1);
      return [
        [-0.71, 1, 0.61],
        [-0.36, 1.032, 0.83],
        [0.08, 1.065, 1.14],
        [0.64, 0.979, 1],
        [0.91, 0.92, 0.786],
      ].map(([offset, radius, k]) => [
        x * w * wt * radius,
        y + lift + offset * high,
        z * d * radius * (a === 1 ? 0.984 : 0.953),
        k,
      ]);
    });
    ribbon(layer, r, band);
  }
  if (clothing.neck === "shawl") {
    // Short, doubled ends emerge at the brooch and turn round the left shoulder.
    for (const a of [-1, 1]) {
      ribbon(
        g,
        tint(r, a === 1 ? 0.96 : 0.68),
        [0, 0.17, 0.45, 0.78, 1].map((f) =>
          [-1, -0.64, -0.21, 0.25, 0.74, 1].map((u, j) => [
            w * (0.72 + f * 0.29) + (0.035 + 0.021 * f) * u + a * 0.022 * f,
            0.57 - f * (a === 1 ? 0.214 : 0.257) + 0.008 * u,
            d * (0.98 - 0.19 * f) +
              0.024 +
              a * 0.019 +
              0.012 * cos(6 * u + 0.91 * f),
            [0.73, 1.09, 0.9, 0.64, 0.96, 0.77][j],
          ]),
        ),
      );
    }
  }
  const pin = group(g, w * 0.732, 0.574, d * 1.12 + 0.012, 0.516);
  const scale = clamp(w / 0.29, 0.78, 1.17);
  pin.scale.setScalar(scale);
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
  const tail = group(torso, fit.shoulder * 0.59, 0.611, -fit.depth * 0.819);
  if (clothing.neck) {
    const cape = clothing.neck === "mantle",
      length = cape ? 0.769 : 0.224;
    finish(tail, "Scarf ends", (g) => {
      for (const a of [1, -1]) {
        const path = [0, 0.22, 0.63, 0.87, 1].map((f) => {
          const w = cape ? 0.111 + 0.185 * f : 0.055 + 0.017 * f;
          return [-1, -0.64, -0.18, 0.27, 0.74, 1].map((u, i) => [
            w * u + (cape ? -0.171 : -0.034) * f + a * 0.031 * f,
            -f * length * (a === 1 ? 1 : 0.827) - 0.022 * u * f,
            -0.008 - 0.082 * f + 0.024 * cos(u * 6 + f) + a * 0.012,
            i % 2 ? 0.81 : 1,
          ]);
        });
        ribbon(g, tint(colors.scarf, a > 0 ? 0.71 : 1.04), path);
      }
    });
  }
  return tail;
}
// A continuous pleated hem. Border points are evaluated on the same cloth
// surface, so the key pattern follows each fold even while striding.
export function hem(pelvis, { fit, colors, clothing }) {
  const { hips: w, depth: d, waist } = fit;
  const length = clothing.top === "bordered" ? 0.267 : 0.206;
  const trim = colors.scarf;
  const cloth = finish(pelvis, "Tunic hem", (g) => {
    const pleat = (a, f) =>
      0.072 * sin(9 * a + f * 2.48) + 0.041 * cos(a * 6 - f * 1.018);
    function point(a, f, bias = 0) {
      const e = pleat(a, f),
        r = 1 + e * (0.19 + f) + bias;
      return [
        (waist * 1.044 * (1 - f) + w * 1.306 * f) * sin(a) * r,
        0.106 - (0.106 + length) * f + 0.012 * sin(a * 3 + 1) * f,
        d * (0.99 + 0.26 * f) * cos(a) * r,
        0.72 + 0.27 * f + e * (2.1 + f * 0.44),
      ];
    }
    const folds = Array.from({ length: 41 }, (_, i) => (tau * i) / 40);
    ribbon(
      g,
      colors.cloth,
      [0, 0.271, 0.562, 0.765, 1].map((f) => folds.map((a) => point(a, f))),
    );
    const count = 24,
      scale = 0.044 / (length + 0.106);
    for (let i = 0; i < count; i++) {
      const path = (u, v) =>
        point((tau * (i + u)) / count, 0.931 - scale * v, 0.033);
      for (const [x, y, X, Y] of [
        [0, 0, 1, 0.17],
        [0, 0, 0.117, 0.981],
        [0, 0.83, 0.741, 1],
        [0.64, 0.356, 0.766, 1],
        [0.276, 0.351, 0.766, 0.531],
        [0.276, 0.35, 0.39, 0.71],
      ]) {
        const corners = [path(x, y), path(X, y), path(X, Y), path(x, Y)];
        loft(
          g,
          trim,
          [
            [corners[0], corners[1]],
            [corners[3], corners[2]],
          ],
          { closed: false },
        );
      }
    }
    if (clothing.top === "apron")
      ribbon(
        g,
        leather,
        [0, 0.372, 0.78, 1].map((f) =>
          Array.from({ length: 14 }, (_, i) =>
            point((i / 13 - 0.5) * 1.89, f, 0.064),
          ),
        ),
      );
    if (clothing.top === "bordered")
      ribbon(
        g,
        trim,
        [0.706, 0.756].map((f) => folds.map((a) => point(a, f, 0.03))),
      );
  });
  const pos = cloth.children[0].geometry.attributes.position,
    rest = pos.array.slice();
  let lastL = NaN,
    lastR = NaN;
  return function drape(l, r) {
    if (Math.abs(lastL - l) + Math.abs(lastR - r) < 0.0005) return;
    lastL = l;
    lastR = r;
    const spread = Math.abs(l - r);
    for (let i = 0; i < rest.length; i += 3) {
      const x = rest[i],
        y = rest[i + 1],
        z = rest[i + 2];
      const side = sat(0.5 + x / (w * 1.47));
      const reach = sat((0.098 - y) / 0.34);
      const lean = (l * (1 - side) + r * side) * reach * 0.96;
      const span = z * (1 + reach * (0.092 + spread * 0.129));
      pos.array[i] = x * (1 + reach * (0.024 + 0.062 * spread));
      pos.array[i + 1] = y * cos(lean) + span * sin(lean) * 0.37;
      pos.array[i + 2] = span * cos(lean) - y * sin(lean);
    }
    pos.needsUpdate = true;
  };
}
