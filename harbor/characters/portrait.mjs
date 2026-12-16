import { group, egg, faces, dice } from "../shapes.mjs";
import {
  tint,
  dye,
  sweep,
  loft,
  ribbon,
  section,
  brass,
  light,
} from "./sculpt.mjs";

// Local millimetres. Landmarks share the same eye line across heads so
// hairstyles, ears, brows and beard pieces register on every face.
export function portrait(parent, { look, colors, features, fit }, eyes) {
  const g = group(parent),
    { form: f, build, beard } = look,
    { skin: s, hair: h } = colors;
  const size = fit.head * 0.001;
  g.scale.set(size * [0.934, 1, 1.098][build], size, size);
  eyes.scale.copy(g.scale);
  const jaw = features.jaw * (f ? 0.814 : 1) * [0.926, 1, 1.071][build];
  const lip = dye(s, "#a63122", f ? 0.56 : 0.225);
  const blush = dye(s, "#b13517", 0.19);
  const chin = (f ? -155 : -183) + (1 - features.jaw) * 24;
  const smile = features.smile;
  // Distinct frontal cheekbone and jaw planes with a recessed eye socket.
  const rows = [
    [chin, 68 * jaw, 148, 130, 77, 29, 0.66],
    [chin + 14, 91 * jaw, 163, 149, 86, 10, 0.82],
    [-119, 109 * jaw, 154, 141, 98, -21, 0.94],
    [-99, 113 * jaw, 155, 139, 96, -55, 1],
    [-72, 120 * jaw ** 0.5, 151, 134, 111, -91, 0.94],
    [-35, 141, 146, 132, 115, -121, 0.91],
    [-12, 145, 136, 119, 105, -140, 0.82],
    [7, 145, 137, 112, 95, -147, 0.63],
    [33, 147, 151, 136, 117, -147, 0.95],
    [71, 148, 145, 131, 102, -137, 0.99],
    [115, 130, 121, 102, 78, -115, 0.87],
    [143, 91, 88, 70, 56, -90, 0.83],
    [166, 38, 34, 27, 17, -35, 0.9],
  ];
  const strips = rows.map(([y, w, front, cheek, side, back, k], j) => {
    const beardShadow = j < 3 && !f && beard === 3 ? 0.62 : 1;
    const frontY = j === 4 ? y + 3 : y;
    const half = [
      [0, frontY, front, 1],
      [w * 0.287, y, front - 3, 0.99],
      [w * 0.6, j === 5 ? y + 5 : y, cheek, 0.965],
      [w * 0.845, j === 5 ? y + 8 : y, side, 0.96],
      [w, j < 5 ? y + 9 : y, side * 0.416, 0.9],
      [w * 0.994, y, back * 0.21, 0.81],
      [w * 0.8, y, back * 0.725, 0.84],
      [w * 0.473, y, back * 0.953, 0.9],
      [0, y, back, 0.87],
    ];
    return [
      ...half,
      ...half
        .slice(1, -1)
        .reverse()
        .map(([x, y, z, k]) => [-x, y, z, k]),
    ].map(([x, y, z, v]) => [x, y, z, k * v * beardShadow]);
  });
  loft(g, s, strips);
  const ink = dye(h, "#170f12", 0.68),
    eyeLine = tint(ink, 0.47);
  for (const a of [-1, 1]) {
    const ear = group(g, 145 * a, -21, 0, 0.19 * a);
    egg(ear, blush, a * 6, 0, 0, 32, 47, 24, true);
    egg(ear, tint(blush, 0.51), a * 13, 3, 19, 14, 28, 6, true);
    sweep(
      ear,
      s,
      [
        [4 * a, -10, 24, 5],
        [a * 17, 6, 24, 6],
        [a * 6, 15, 22, 4],
        [a, 10, 22, 1],
      ],
      5,
    );
    if (f) {
      egg(ear, brass, 11 * a, -39, 13, 10);
      egg(ear, light, 11 * a, -53, 13, 7, 15, 7);
    }
    const eye = group(eyes, a * 64, 0, 128, a * 0.393);
    const lift = a === 1 ? 9 * smile : -1;
    const lid = f ? 1.105 : 1;
    const edge = (x, y, z) => [x * a, y * lid, z];
    const outer = edge(39, 6, 1),
      inner = edge(-35, -4, 1);
    const top = [
      inner,
      edge(-14, 8 + lift * 0.34, 9),
      edge(9, 13 + lift * 0.43, 10),
      edge(26, 12, 6),
      outer,
    ];
    const bottom = [
      inner,
      edge(-14, -12, 9),
      edge(10, -12, 10),
      edge(27, -5, 6),
      outer,
    ];
    ribbon(eye, "#ffebc9", [bottom, top]);
    const pupil = group(eye, 4 - 3 * a, 1, 11);
    egg(pupil, "#361c12", 0, 0, 0, 12, 13, 4, true);
    egg(pupil, "#150f12", 0, 1, 2, 8.4, 11, 3, true);
    egg(pupil, "#fff9df", -3, 6, 5.2, 2.5, 2.7, 1.4);
    sweep(
      eye,
      eyeLine,
      top.map(([x, y, z], i) => [x, y, z + 3, [1, 3, 4, 4, f ? 3 : 1][i]]),
      5,
    );
    sweep(
      eye,
      tint(blush, 0.581),
      bottom.map(([x, y, z], i) => [x, y - 1, z + 1, i && i < 4 ? 1.6 : 0.3]),
      4,
    );
    ribbon(eye, tint(s, 0.755), [
      top,
      top.map(([x, y, z], i) => [x, y + [4, 11, 11, 10, 3][i], z + 1]),
    ]);
    const thickness = (f ? 0.74 : 1) * features.brow;
    const points = [
      [-48, 27, 4, 5],
      [-27, 23, 11, 12],
      [7, 39 + lift, 13, 15],
      [29, 47 + lift, 11, 11],
      [58, 34, -10, 0.85],
    ];
    sweep(
      group(g, a * 64, 0, 128, a * 0.393),
      ink,
      points.map(([x, y, z, r]) => [
        x * a,
        y + (a === 1 ? -4 : 0),
        z + 5,
        r * thickness,
        r * 1.24,
      ]),
      6,
    );
  }
  // Nose bridge, wing, underside and nostril on each side.
  const reach = 155 + (f ? 50 : 89) * features.nose;
  for (const a of [-1, 1]) {
    const ridge = [0, 34, 151],
      mid = [0, -24, (reach + 157) * 0.5],
      tip = [0, -67, reach],
      base = [0, -74, 166];
    const wing = [a * 32, -56, 155],
      corner = [a * 12, -63, reach - 15];
    const root = [a * 16, 26, 138],
      side = [a * 21, -27, 142];
    faces(g, tint(dye(s, "#b53e25", 0.32), a > 0 ? 1.07 : 0.86), [
      root,
      ridge,
      mid,
      root,
      mid,
      side,
      mid,
      tip,
      corner,
      mid,
      corner,
      side,
      side,
      corner,
      wing,
    ]);
    faces(g, tint(blush, 0.79), [
      tip,
      base,
      corner,
      corner,
      base,
      wing,
      wing,
      [a * 28, -67, 145],
      base,
    ]);
    sweep(
      g,
      tint(s, 0.35),
      [
        [a * 10, -65, 174, 1],
        [a * 17, -62, 169, 2.5],
        [a * 23, -64, 160, 1.4],
      ],
      5,
    );
  }
  // Asymmetric smile and recessed lower lids keep the expression readable at a distance.
  for (const a of [-1, 1]) {
    const crease = group(g, a * 64, 0, 128, a * 0.393);
    sweep(
      crease,
      tint(s, 0.65),
      [
        [-21 * a, -18, 5, 0.7],
        [4 * a, -23, 10, 1.8],
        [27 * a, -18, 7, 1.3],
        [40 * a, -11, 3, 0.25],
      ],
      5,
    );
  }
  const smileY = -94 + 21 * smile;
  const mouth = [
    [-65, -99, 144],
    [-32, -101, 155],
    [0, -99, 158],
    [29, -96 + smile * 4, 156],
    [55, smileY, 148],
    [74, smileY + 5, 140],
  ];
  const lower = mouth.map(([x, y, z], i) => [
    x,
    y - [0, 5, 8, 6, 2, 0][i],
    z - [0, 1, 0, 0, 1, 0][i],
  ]);
  // Store the rest lip contour in head space for the dialogue close-up.
  parent.userData.lips = mouth.map(([x, y, z]) => [
    x * g.scale.x,
    y * size,
    z * size,
  ]);
  ribbon(g, lip, [lower, mouth]);
  sweep(
    g,
    tint(lip, 0.256),
    mouth.map(([x, y, z], i) => [
      x,
      y,
      z + 1,
      [1.5, 3.45, 3.6, 3.5, 3.15, 0.55][i],
    ]),
    6,
  );
  sweep(
    g,
    tint(s, 0.65),
    [
      [-21, -113, 151, 0.2],
      [0, -115, 153, 2.1],
      [25, -111, 151, 0.45],
    ],
    5,
  );
  sweep(
    g,
    tint(blush, 0.64),
    [
      [49, smileY + 8, 149, 0.3],
      [63, smileY + 7, 144, 2],
      [72, smileY, 138, 0.3],
    ],
    5,
  );
  if (beard === 1 || beard === 2) {
    const wide = beard === 2;
    const b = group(g);
    b.scale.x = wide ? jaw : 0.46;
    b.position.z = wide ? 0 : 4;
    section(
      b,
      h,
      [
        [-211, 39, 34, 0, 90, 0.65],
        [-176, wide ? 98 : 79, 65, 0, 94, 0.87],
        [-146, 119, 90, 0, 72],
        [-115, 119, 94, 0, 64, 1.2],
      ],
      13,
    );
    for (let a of [-1, 1]) {
      sweep(g, h, [
        [0, -82, 159, 6],
        [a * 23, -81, 158, 10],
        [a * 45, -87, 149, 9],
        [a * 65, -104, 134, 3],
      ]);
      if (wide)
        sweep(g, h, [
          [a * 132, 36, 56, 21],
          [a * 136, -52, 62, 24],
          [a * 109 * jaw, -117, 81, 40],
          [a * 74 * jaw, -151, 123, 34],
          [a * 31, -171, 147, 15],
        ]);
    }
  } else if (!f || beard === 3) {
    const random = dice(371),
      points = [];
    // Distribute flecks across the actual jaw facets, including the sides.
    for (let i = 0; i < (beard === 3 ? 765 : 510); i++) {
      const j = Math.floor(random() * 4),
        k = Math.floor(random() * 4);
      const u = random(),
        v = random(),
        a = random() < 0.5 ? -1 : 1;
      const at = (row, d) => row[k][d] * (1 - u) + row[k + 1][d] * u;
      const sample = (d) =>
        at(strips[j], d) * (1 - v) + at(strips[j + 1], d) * v;
      const x = sample(0) * a,
        y = sample(1),
        z = sample(2) + 1.16;
      if (
        y > -112 + Math.max(0, Math.abs(x) - 66) * 0.63 ||
        y < chin + 2 ||
        (Math.abs(x) < 31 && y > -119)
      )
        continue;
      points.push(
        [x - 1.57, y - 1.6, z],
        [x + 1.6, y - 1.6, z],
        [x + random() * 2 - 1, y + 2.6, z],
      );
    }
    faces(g, tint(s, beard === 3 ? 0.22 : 0.38), points);
  }
}
