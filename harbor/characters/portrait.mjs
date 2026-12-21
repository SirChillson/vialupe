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
export function portrait(parent, { look, colors, features, fit }, eyes, mask) {
  const g = group(parent),
    { form: f, build, beard } = look,
    { skin: s, hair: h } = colors;
  const size = fit.head * 0.001;
  g.scale.set(size * [0.934, 1, 1.098][build], size, size);
  eyes.scale.copy(g.scale);
  const moving = group(mask);
  moving.scale.copy(g.scale);
  const jaw = features.jaw * (f ? 0.814 : 1) * [0.999, 1.075, 1.139][build];
  const lip = dye(s, "#a63122", f ? 0.56 : 0.225);
  const blush = dye(s, "#b13517", 0.19);
  const chin = (f ? -155 : -183) + (1 - features.jaw) * 24;
  const smile = features.smile;
  // Distinct frontal cheekbone and jaw planes with a recessed eye socket.
  const rows = [
    [chin, 81 * jaw, 148, 129, 99, 23, 0.66],
    [chin + 14, 96 * jaw, 160, 145, 107, 13, 0.82],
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
    const beardShadow = j < 3 && !f ? (beard === 3 ? 0.62 : 0.89) : 1;
    const frontY = j === 4 ? y + 3 : y;
    const half = [
      [0, frontY, front, 1],
      [w * 0.287, y, front - 3, 0.99],
      [w * 0.6, j === 5 ? y + 5 : y, cheek, 0.965],
      [w * 0.845, j === 5 ? y + 8 : y, side, 0.96],
      [w, j < 5 ? y + (5 - j) * 4 : y, side * 0.61, 0.9],
      [w * 0.994, y + Math.max(0, 5 - j) * 5, back * 0.21, 0.81],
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
    const ear = group(g, 153 * a, -18, 29, 0.41 * a);
    egg(ear, blush, a * 6, 0, 0, 38, 47, 26, true);
    egg(ear, tint(blush, 0.51), a * 13, 3, 22, 17, 27, 7, true);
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
    const lift = a === 1 ? 7 * smile : -4;
    const lid = f ? 1.105 : 1;
    const edge = (x, y, z) => [x * a, y * lid, z];
    const outer = edge(42, 2, 1),
      inner = edge(-38, -3, 1);
    const top = [
      inner,
      edge(-14, 11 + lift * 0.34, 9),
      edge(9, 13 + lift * 0.43, 11),
      edge(26, 10, 6),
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
    const pupil = group(eye, 9 - 4 * a, 1, 12);
    egg(pupil, "#361c12", 0, 0, 0, 13, 13, 4, true);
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
      [-55, 42, 13, 2],
      [-37, 28, 15, 12],
      [-23, 28, 17, 14],
      [7, 37, 14, 15],
      [27, 39, 10, 10],
      [55, 19, -9, 1],
    ];
    sweep(
      group(moving, a * 64, 0, 128, a * 0.393),
      ink,
      points.map(([x, y, z, r]) => [
        x * a,
        y + (a === 1 ? 1 : -2),
        z + 5,
        r * thickness,
        r * 1.17,
      ]),
      6,
    );
  }
  nose(g, s, features.nose * (f ? 0.77 : 1));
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
  // Model both lips around a shared seam. The dark ribbon opens with
  // the lower lip, so speech follows a smile or a frown exactly.
  const lips = group(moving);
  const span = Math.min(1.07, 0.19 + 0.79 * jaw);
  mask.userData.span = span;
  lips.scale.x = span;
  const contour = [
    [-67, 141],
    [-54, 149],
    [-35, 155],
    [-16, 158],
    [0, 159],
    [16, 158],
    [35, 155],
    [54, 149],
    [67, 141],
  ];
  const top = contour.map(([x, z]) => [x, -95, z]);
  const bottom = contour.map(([x, z]) => [x, -99, z]);
  ribbon(lips, tint(lip, 0.16), [bottom, top]);
  // A narrow flash of teeth only appears with an open vowel.
  const teeth = contour.slice(1, -1);
  ribbon(lips, "#ffe1b2", [
    teeth.map(([x, z]) => [x, -96, z + 0.7]),
    teeth.map(([x, z]) => [x, -95, z + 0.7]),
  ]);
  ribbon(lips, lip, [
    bottom.map(([x, y, z]) => [x, y - 5 * (1 - (x / 67) ** 2), z - 1]),
    bottom,
  ]);
  sweep(
    lips,
    tint(lip, 0.29),
    top.map(([x, y, z]) => [x, y, z, Math.abs(x) > 65 ? 0.4 : 1.65]),
    6,
  );
  sweep(
    lips,
    tint(s, 0.65),
    [
      [-21, -113, 151, 0.2],
      [0, -115, 153, 2.1],
      [25, -111, 151, 0.45],
    ],
    5,
  );
  if (beard === 1 || beard === 2) facialHair(g, lips, h, jaw, beard);
  else if (!f || beard === 3) {
    const random = dice(371),
      points = [];
    // Distribute flecks across the actual jaw facets, including the sides.
    for (let i = 0; i < (beard === 3 ? 1060 : 795); i++) {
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
        z = sample(2) + 1.41;
      if (
        y > -112 + Math.max(0, Math.abs(x) - 66) * 0.63 ||
        y < chin + 2 ||
        (Math.abs(x) < 31 && y > -119)
      )
        continue;
      points.push(
        [x - 1.95, y - 2, z],
        [x + 2, y - 1.9, z],
        [x + random() * 2 - 1, y + 3.4, z],
      );
    }
    faces(g, tint(s, beard === 3 ? 0.22 : 0.38), points);
  }
}

// All sections extend into the face. The bridge, alae and rounded tip share
// one continuous, capped surface. Fit the same nose to each facial plane.
function nose(g, skin, scale) {
  // A gently hooked ridge with a blunt tip. Cross sections run all the way
  // back into the socket, even on the shortest face profile.
  const rings = [
    [-66.9, 13, 153, 0.64],
    [-65, 16, 161 + 22 * scale, 0.72],
    [-62, 24, 158 + 38 * scale, 0.78],
    [-57, 27, 155 + 45 * scale, 0.99],
    [-51, 25, 155 + 48 * scale, 1.025],
    [-43, 22, 155 + 45 * scale, 1.01],
    [-17, 18, 151 + 29 * scale, 0.99],
    [7, 15, 151 + 15 * scale, 0.93],
    [28, 19, 155, 0.91],
    [41, 17, 142, 0.86],
  ];
  const rose = dye(skin, "#b73e26", 0.27);
  section(
    g,
    rose,
    rings.map(([y, x, z, k]) => [y, x, (z - 108) * 0.5, 0, (z + 108) * 0.5, k]),
    12,
    ([x, y, z, k], a, j) => [
      x,
      y,
      z - (j === 2 || j === 3 ? 7 : 0) * Math.sin(2 * a) ** 2,
      k,
    ],
  );
  for (const a of [-1, 1]) {
    egg(g, tint(rose, 0.88), a * 19, -56, 155, 11, 8, 12, true);
  }
}

function facialHair(g, lips, h, jaw, beard) {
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
    // Fit the moustache to the upper lip so it follows the smile.
    sweep(lips, h, [
      [0, -82, 159, 6],
      [a * 23, -80, 158, 10],
      [a * 45, -84, 152, 8],
      [a * 65, -92, 142, 2],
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
}
