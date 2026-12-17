// Local-space scenery. The caller batches the pieces with their host so
// shutters, climbing vines and hanging signs stay attached to the façade.
import {
  group,
  box,
  cylinder,
  rod,
  egg,
  faces,
  line,
  profile,
  dice,
  pi,
  tau,
  sin,
  cos,
} from "./shapes.mjs";

const timber = "#68412b",
  gilt = "#e4ac51",
  lime = "#ffe3b7",
  blue = "#275f62",
  rust = "#ad4932",
  leaf = "#657439";
const random = dice(422);
const pickHue = (a) => a[Math.floor(random() * a.length)];

// Each leaf folds along its midrib. Emit one set of triangles per pigment.
function sprays(g) {
  const piles = new Map();
  return {
    leaf(x, y, z, a, l, w, rise, c) {
      if (!piles.has(c)) piles.set(c, []);
      const p = [x, y, z],
        end = [x + l * cos(a), y + rise, z + l * sin(a)];
      const middle = [
        x + 0.45 * l * cos(a),
        y + rise * 0.48 + w * 0.48,
        z + 0.45 * l * sin(a),
      ];
      for (const k of [-1, 1]) {
        const edge = [
          middle[0] - k * w * sin(a),
          middle[1] - w * 0.65,
          middle[2] + k * w * cos(a),
        ];
        piles.get(c).push(p, middle, edge, middle, end, edge);
      }
    },
    finish() {
      for (const [c, points] of piles) faces(g, c, points);
    },
  };
}
export function blossom(g, x, y, z, r = 1) {
  const s = sprays(g);
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4,
      h = (0.16 + random() * 0.46) * r,
      reach = (0.17 + random() * 0.44) * r;
    const u = x + reach * sin(a),
      v = z + reach * cos(a);
    rod(
      g,
      "#585c20",
      [x, y - 0.1 * r, z],
      [u, y + h, v],
      r * 0.021,
      r * 0.009,
      4,
    );
    for (let k = 0; k < 9; k++) {
      const t = 0.32 + random() * 0.7;
      s.leaf(
        x + t * (u - x),
        y + t * h,
        z + t * (v - z),
        a + k * 2.4,
        0.24 * r,
        0.072 * r,
        r * (random() - 0.34) * 0.29,
        pickHue(["#788035", "#99a349", "#405a29"]),
      );
    }
    for (let j = 0; j < 4; j++) {
      const b = j * 1.57 + a;
      const flower = pickHue(["#b62c54", "#e34667", "#ef6984", "#c93979"]);
      for (let k = 0; k < 3; k++)
        s.leaf(
          u + sin(b) * r * 0.1,
          y + h,
          v + cos(b) * r * 0.1,
          k * 2.094 + b,
          0.117 * r,
          0.062 * r,
          0.1 * r,
          flower,
        );
    }
  }
  s.finish();
}

export function olive(g, x, z, r) {
  const u = group(g, x, 0, z);
  u.scale.setScalar(r);
  const s = sprays(u),
    bark = "#715038";
  profile(
    u,
    bark,
    [
      [0, 0.36, 0.31],
      [0.3, 0.22, 0.21, 0.055],
      [1.07, 0.168, 0.19, 0.24, 0.09],
      [1.7, 0.19, 0.15, -0.03, 0.04],
      [2.48, 0.1, 0.09, 0.12, 0.1],
    ],
    8,
  );
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      dx = sin(a),
      dz = cos(a),
      radius = 1 + random() * 0.49;
    line(
      u,
      i % 2 ? bark : "#886043",
      [
        [0.65 * dx, 0.024, 0.65 * dz],
        [0.19 * dx, 0.24, 0.18 * dz],
        [0.24 + 0.129 * dx, 1.1, 0.075 + 0.14 * dz],
        [0.11 * dx, 1.57, 0.09 * dz],
      ],
      0.09,
      0.046,
      5,
    );
    const end = [radius * dx, 2.3 + random() * 0.71, radius * dz];
    line(
      u,
      bark,
      [
        [0, 1.58, 0.04],
        [dx * 0.52, 1.87, dz * 0.54],
        [dx * 1.03, 2.02 + random() * 0.14, dz * 0.96],
        end,
      ],
      0.145,
      0.055,
      6,
    );
    for (let j = 0; j < 4; j++) {
      const b = a + 1.75 * j,
        dist = j ? 0.48 : 0,
        X = end[0] + dist * sin(b),
        Z = end[2] + dist * cos(b),
        Y = end[1] + random() * 0.45;
      const crown = egg(
        u,
        pickHue(["#576636", "#66743b", "#788443"]),
        X,
        Y,
        Z,
        0.64,
        0.43,
        0.58,
      );
      crown.rotation.set(b, 0.4 * j, a * 0.17);
      egg(
        u,
        pickHue(["#8b984d", "#98a454", "#b0af65"]),
        X - 0.1,
        Y + 0.275,
        Z,
        0.59,
        0.347,
        0.56,
      ).rotation.y = b;
      for (let n = 0; n < 35; n++) {
        const angle = n * 2.4 + b,
          t = random() * 1.9 - 1,
          l = Math.sqrt(1 - t * t);
        const xx = X + 0.42 * l * cos(angle),
          yy = Y + 0.11 + t * 0.4,
          zz = Z + 0.42 * l * sin(angle);
        s.leaf(
          xx,
          yy,
          zz,
          angle,
          0.21 + random() * 0.22,
          0.076,
          (t - 0.16) * 0.32,
          t > 0
            ? pickHue(["#a2ad64", "#b7bb71", "#859452"])
            : pickHue(["#68773c", "#819047", "#485d37"]),
        );
      }
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = 0.61 * cos(i * 1.57),
      y = 3.22 + random() * 0.33,
      z = 0.61 * sin(i * 1.57);
    egg(u, "#91a053", x, y, z, 0.8, 0.56, 0.71);
    for (let k = 0; k < 62; k++) {
      const a = k * 2.4,
        d = Math.sqrt(random());
      s.leaf(
        x + 0.63 * d * cos(a),
        y + 0.44 * Math.sqrt(1 - d * d),
        z + 0.55 * d * sin(a),
        a,
        0.27,
        0.091,
        0.18 - 0.21 * d,
        pickHue(["#869447", "#aec16b", "#abb763"]),
      );
    }
  }
  s.finish();
}
export function cypress(g, h) {
  cylinder(g, timber, 0, 0.5, 0, 0.138, 1, 0.092, 7);
  const s = sprays(g);
  for (let i = 0; i < 10; i++) {
    const t = i / 10,
      w = 0.5 * (1 - t * t) + 0.06,
      y = 0.84 + (h - 1) * t;
    egg(
      g,
      t < 0.4 ? "#364f35" : "#526936",
      0,
      y,
      0,
      w,
      h * 0.131,
      w,
    ).rotation.y = i;
    for (let k = 0; k < 18; k++) {
      const a = k * 2.4 + i;
      s.leaf(
        w * 0.69 * cos(a),
        y,
        w * 0.69 * sin(a),
        a,
        w * 0.38,
        0.116,
        h * 0.108,
        pickHue(["#667d45", "#536a37", "#405a32"]),
      );
    }
  }
  s.finish();
}

export function joinery(g, w, h, d, index, lights) {
  const paint = pickHue([blue, "#406866", "#82412c", "#4b6c75"]);
  for (let side = 0; side < 4; side++) {
    const width = side % 2 ? d : w;
    const plane = group(g, 0, 0, 0, (side * pi) / 2);
    const wall = group(plane, 0, 0, (side % 2 ? w : d) / 2);
    const count = Math.max(1, Math.floor(width / 2.8));
    for (let j = 0; j < count; j++) {
      const x = side ? ((j + 0.5) * width) / count - width / 2 : w * 0.225;
      if (!side && (j || index % 4 === 0 || w < 4.7)) continue;
      const p = group(wall, x, h > 4.8 ? 3.55 : 2.32, 0.015);
      if ((index + j * 2 + side) % 3 !== 1) lights.windowAt(p);
      box(p, "#392923", 0, 0, 0, 1.03, 1.22, 0.07);
      for (const k of [-1, 1]) {
        box(p, lime, k * 0.555, 0, 0.024, 0.098, 1.3, 0.159);
        box(p, timber, k * 0.22, 0, 0.049, 0.051, 1.21, 0.05);
        const hinge = group(
          p,
          k * 0.59,
          0,
          0.123,
          k * (-0.19 - random() * 0.49),
        );
        for (let i = 0; i < 4; i++)
          box(hinge, paint, k * (0.063 + i * 0.115), 0, 0, 0.108, 1.15, 0.07);
        for (const a of [-1, 1])
          box(hinge, timber, k * 0.244, 0.388 * a, 0.04, 0.475, 0.065, 0.056);
      }
      box(p, "#c9a57c", 0, 0.635, 0.08, 1.32, 0.11, 0.27);
      box(p, lime, 0, -0.63, 0.091, 1.36, 0.131, 0.36);
      if ((index + j + side) % 3 === 0) {
        box(p, rust, 0, -0.444, 0.195, 0.93, 0.278, 0.25);
        blossom(p, 0, -0.315, 0.202, 0.52);
      }
    }
    if (side % 2 === 0) {
      for (let x = -w / 2 + 0.2; x < w / 2; x += 0.58)
        box(wall, timber, x, h - 0.195, 0.145, 0.128, 0.175, 0.41);
      box(wall, timber, 0, h - 0.088, 0.095, w + 0.23, 0.113, 0.258);
    }
    // Worn rendering at the base of the walls and exposed brick beneath.
    for (let j = 0; j < width * 1.9; j++) {
      const u = (random() - 0.5) * (width - 0.5),
        y = 0.38 + random() * 0.53;
      box(
        wall,
        pickHue(["#a75037", "#bb6744", "#be7551"]),
        u,
        y,
        0.025,
        0.09 + random() * 0.27,
        0.043 + random() * 0.117,
        0.005 + j * 0.00042,
      );
    }
  }
  const door = group(g, -Math.min(0.195 * w, w / 2 - 1.36), 0, d / 2);
  for (const a of [-1, 1]) {
    for (const y of [0.83, 2.46]) {
      box(door, "#493932", 0.602 * a, y, 0.171, 0.544, 0.069, 0.03);
      for (const x of [0.43, 0.79]) egg(door, gilt, x * a, y, 0.193, 0.034);
    }
    cylinder(
      door,
      "#4e3120",
      a * 0.196,
      1.552,
      0.162,
      0.128,
      0.028,
      0.128,
      12,
    ).rotation.x = pi / 2;
    for (let k = 0; k < 9; k++) {
      const pt = (i) => [
        a * 0.196 + 0.082 * sin((i * tau) / 9),
        1.47 + 0.101 * cos((i * tau) / 9),
        0.241,
      ];
      rod(door, gilt, pt(k), pt(k + 1), 0.016, 0.016, 4);
    }
  }
  box(door, paint, 0, 3.08, 0.36, 2.12, 0.113, 0.042);
  box(door, gilt, 0, 3.08, 0.397, 0.173, 0.173, 0.04).rotation.z = pi / 4;
  if (index % 3 === 1) {
    const p = group(g, w * 0.41, 0, d * 0.5 + 0.27);
    line(
      p,
      timber,
      [
        [0, 0, 0],
        [-0.17, 1.6, 0],
        [0, 2.8, 0],
        [-0.48, h - 0.36, 0],
        [-2.35, h - 0.42, 0],
      ],
      0.056,
      0.018,
      5,
    );
    for (let j = 0; j < 7; j++)
      blossom(p, -0.41 * j, h - 0.75 - 0.42 * sin(j * 0.8), 0, 0.61);
  }
}

// A stitched canvas canopy with a catenary seam and a scalloped valance.
export function canopy(g, colour) {
  for (let i = -5; i <= 5; i++) {
    const x = i * 0.311,
      c = i % 2 ? colour : "#ffe3b8",
      cloth = [];
    const point = (a, j) => [
      x + a * 0.1555,
      2.74 - Math.abs(j) * 0.082 - 0.084 * sin((Math.abs(j) * pi) / 5),
      j * 0.2,
    ];
    const quad = (a, b, c, d) => cloth.push(a, b, c, a, c, d);
    for (let j = -5; j < 5; j++)
      quad(point(-1, j), point(1, j), point(1, j + 1), point(-1, j + 1));
    for (let j = 0; j < 6; j++) {
      const hem = (k) => [
        x + 0.1555 * (k / 3 - 1),
        2.123 - 0.109 * sin((k * pi) / 6),
        1.016,
      ];
      const edge = (k) => [x + 0.1555 * (k / 3 - 1), 2.33, 1];
      quad(edge(j), edge(j + 1), hem(j + 1), hem(j));
      rod(g, "#efb767", hem(j), hem(j + 1), 0.009, 0.009, 4);
    }
    faces(g, c, cloth);
  }
  for (const a of [-1, 1]) {
    rod(g, timber, [-1.76, 2.29, a * 0.982], [1.76, 2.29, a * 0.982], 0.04);
    for (const b of [-1, 1]) {
      rod(
        g,
        timber,
        [1.426 * a, 2.24, 0.661 * b],
        [1.68 * a, 2.29, 0.977 * b],
        0.037,
      );
      for (let i = 0; i < 3; i++)
        cylinder(
          g,
          "#d9aa68",
          1.43 * a,
          2.15 + 0.034 * i,
          0.658 * b,
          0.066,
          0.026,
          0.066,
          8,
        );
    }
  }
}
export function barrel(g, x, z, scale = 1) {
  const p = group(g, x, 0, z);
  p.scale.setScalar(scale);
  const at = (a, r, y) => [r * sin(a), y, r * cos(a)];
  for (let i = 0; i < 14; i++) {
    const a = (i * tau) / 14,
      b = a + 0.438;
    const quad = (r, y, s, v) => [
      at(a, r, y),
      at(b, r, y),
      at(b, s, v),
      at(b, s, v),
      at(a, s, v),
      at(a, r, y),
    ];
    faces(p, pickHue(["#97572c", "#b37239", "#c8884e"]), [
      ...quad(0.365, 0, 0.43, 0.52),
      ...quad(0.43, 0.52, 0.365, 1.04),
    ]);
  }
  cylinder(p, timber, 0, 0.52, 0, 0.354, 1.024, 0.354, 14);
  cylinder(p, "#794629", 0.16, 1.058, 0, 0.055, 0.026, 0.053, 8);
  for (let j = 0; j < 7; j++) {
    const seam = group(p, 0, 0, 0, ((j + 0.25) * tau) / 7);
    for (const y of [0.31, 0.77])
      box(seam, "#a07c55", 0, y, 0.414, 0.037, 0.034, 0.018);
  }
  for (const h of [0.093, 0.31, 0.77, 0.967])
    cylinder(
      p,
      "#484345",
      0,
      h,
      0,
      0.384 + 0.124 * Math.min(h, 1.04 - h),
      0.065,
      undefined,
      14,
    );
  for (let j = -2; j <= 2; j++)
    box(
      p,
      "#b57b44",
      0,
      1.04,
      j * 0.124,
      Math.sqrt(0.47 - (j * 0.25) ** 2),
      0.021,
      0.116,
    );
}
export function coil(g, x, y, z, r) {
  for (let j = 0; j < 3; j++) {
    const points = Array.from({ length: 19 }, (_, i) => [
      x + sin((i * tau) / 18) * r,
      y + j * 0.036,
      z + cos((i * tau) / 18) * r,
    ]);
    line(g, "#d3a161", points, 0.024, 0.023, 5);
  }
}

export function column(g, x, z, h = 3.31) {
  const p = group(g, x, 0, z);
  for (const [y, r, t, c] of [
    [0.12, 0.419, 0.24, "#d6ad7c"],
    [0.29, 0.363, 0.104, lime],
    [0.393, 0.315, 0.12, blue],
    [h - 0.31, 0.299, 0.144, blue],
    [h - 0.18, 0.371, 0.096, lime],
    [h - 0.067, 0.424, 0.127, "#d2a46c"],
  ])
    box(p, c, 0, y, 0, r * 2, t, r * 2);
  cylinder(p, "#d7bc93", 0, h / 2, 0, 0.273, h - 0.544, 0.231, 14);
  for (let j = 0; j < 12; j++) {
    const a = (j * tau) / 12;
    rod(
      p,
      lime,
      [0.264 * sin(a), 0.45, 0.264 * cos(a)],
      [0.233 * sin(a), h - 0.39, 0.233 * cos(a)],
      0.037,
      0.031,
      5,
    );
  }
  for (const y of [0.49, h - 0.456]) cylinder(p, gilt, 0, y, 0, 0.313, 0.043);
}
export function standard(g, sign) {
  const p = group(g, 0, 0, 0, -sign * 0.36);
  cylinder(p, "#ad8d65", 0, 0.15, 0, 0.265, 0.3, 0.205, 8);
  cylinder(p, timber, 0, 1.745, 0, 0.052, 3.46, 0.044, 8);
  egg(p, gilt, 0, 3.527, 0, 0.093, 0.158, 0.093);
  rod(p, gilt, [-0.077 * sign, 3.29, 0], [1.08 * sign, 3.29, 0], 0.039);
  for (let j = 0; j < 8; j++) {
    const at = (i, y) => [
      sign * (0.119 + 0.111 * i),
      3.308 - y,
      0.044 * cos((i * pi) / 2),
    ];
    const a = at(j, 0),
      b = at(j + 1, 0),
      c = at(j, 1.61 - Math.abs(4 - j) * 0.082),
      d = at(j + 1, 1.61 - Math.abs(3 - j) * 0.082);
    faces(p, j % 2 ? "#235985" : "#21547f", [a, b, c, c, b, d]);
    for (const [q, r] of [
      [a, b],
      [c, d],
    ])
      rod(p, gilt, q, r, 0.019, 0.019, 4);
  }
  const emblem = group(p, sign * 0.56, 2.56, 0);
  for (const side of [-1, 1]) {
    box(emblem, "#ffdb80", 0, 0, side * 0.055, 0.166, 0.166, 0.021).rotation.z =
      pi / 4;
    for (const k of [-1, 1])
      for (let j = 0; j < 3; j++)
        egg(
          emblem,
          "#ffe19e",
          k * (0.161 + 0.035 * j),
          0.02 + j * 0.073,
          side * 0.061,
          0.132,
          0.035,
          0.016,
        ).rotation.z = k * 0.36;
  }
}
export function garden(g, rx, rz) {
  const s = sprays(g);
  for (let i = 0; i < 110; i++) {
    const a = random() * tau,
      d = Math.sqrt(random()),
      x = rx * d * sin(a),
      z = rz * d * cos(a);
    if (i % 3 === 0)
      egg(
        g,
        pickHue(["#b29b77", "#ccb994", "#bda983"]),
        x,
        0.032,
        z,
        0.096,
        0.082,
        0.15,
      );
    else
      for (let k = 0; k < 8; k++)
        s.leaf(
          x,
          0,
          z,
          k * 2.4,
          0.087 + random() * 0.18,
          0.046,
          0.128 + random() * 0.25,
          pickHue(["#9da043", "#997f2c", "#c6b448", "#758031"]),
        );
  }
  s.finish();
}
export function sanctuary(g) {
  for (const x of [-3.33, -1.995, -0.663, 0.663, 1.995, 3.33])
    column(g, x, 0, 4.07);
  box(g, blue, 0, 4.19, 0, 7.97, 0.239, 0.88);
  for (let i = -11; i <= 11; i++)
    box(g, lime, 0.34 * i, 4.19, 0.464, 0.089, 0.248, 0.12);
  box(g, lime, 0, 4.426, 0, 8.24, 0.23, 0.99);
  for (let k of [-1, 1]) {
    faces(g, "#b6593c", [
      [-4, 4.53, 0.39 * k],
      [4, 4.53, 0.39 * k],
      [0, 5.76, 0.39 * k],
    ]);
    for (const side of [-1, 1])
      rod(
        g,
        lime,
        [0, 5.78, k * 0.425],
        [4.14 * side, 4.487, k * 0.425],
        0.138,
        0.133,
        8,
      );
  }
  for (let i = -2; i <= 2; i++)
    egg(
      g,
      gilt,
      i * 0.85,
      4.882,
      0.404,
      0.214,
      i === 0 ? 0.286 : 0.163,
      0.065,
      true,
    );
}
