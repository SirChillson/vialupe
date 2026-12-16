import { group, egg, dice, sin, cos, tau } from "../shapes.mjs";
import { section, sweep, tint, dye, brass } from "./sculpt.mjs";

// Locks are tapered paths, with a separate silhouette on each side.
export function hairpiece(parent, { look, colors, fit }) {
  const { style, build } = look;
  if (style === 4) return;
  const g = group(parent),
    s = fit.head * 0.001;
  g.scale.set(s * [0.934, 1, 1.098][build], s, s);
  if (style === 0) {
    g.scale.x *= 1.061;
    g.scale.z *= 1.022;
  }
  const c = colors.hair,
    random = dice(237);
  const lock = (path, col = c, axis = [0, 0, 1]) =>
    sweep(g, col, path, 7, axis);
  const light = dye(c, "#d8aa87", 0.036);
  section(
    g,
    tint(c, 0.78),
    [
      [-114, 74, 39, 0, -62],
      [-51, 138, 86, 0, -65],
      [21, 148, 109, 0, -45],
      [93, 149, 148, 0, -9],
      [148, 125, 135],
      [175, 65, 66],
    ],
    15,
  );
  const crop = style === 1,
    knot = style === 2,
    waves = style === 3,
    braided = style === 5;
  for (const a of [-1, 1]) {
    lock(
      [
        [a * 115, 123, 87, 29],
        [a * 137, 64, 73, 30],
        [a * 132, 20, 82, 23],
        [a * 128, -28, 90, 8],
      ],
      tint(c, 0.73),
    );
  }
  const n = braided ? 25 : 16;
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.11) * tau) / n,
      front = cos(t),
      x = sin(t),
      y = front * 78 + 34 + 13 * sin(i * 3.3);
    const path = (r, h, angle, width, d = width) => [
      sin(t + angle) * r,
      h,
      cos(t + angle) * r - 8,
      width,
      d,
    ];
    const color = tint(i % 4 ? c : light, 0.97 + 0.46 * random());
    if (knot || braided) {
      const drop = braided && front < 0.54;
      const pts = [
        path(84, 159, 0.16, 29),
        path(142, 106, 0.04, 30),
        path(146, y, 0, 20),
      ];
      if (drop) {
        for (let j = 1; j < 6; j++)
          pts.push(
            path(
              167 + 8 * sin(j * 2),
              y - j * (39 + (i % 3) * 5),
              -0.05 + 0.05 * sin(j * 1.6),
              j === 5 ? 8 : 17,
            ),
          );
        if (i % 3 === 0) egg(g, brass, ...pts[6].slice(0, 3), 18, 10, 17);
      }
      lock(pts, color, [x, 0, front]);
    } else if (crop) {
      lock(
        [
          path(16, 156 + sin(5 * t) * 7, 0.18, 31),
          path(111, 132 + cos(t * 3) * 11, 0.09, 39),
          path(144, y + 17, 0, 30),
          path(125, y - 34, -0.04, 6),
        ],
        color,
        [x, 0, front],
      );
    } else if (front < 0.65) {
      const b = waves ? -169 : -63,
        r = 38 + random() * 21;
      lock(
        [
          path(99, 138, -0.14, 45),
          path(142, 119, 0.03, r),
          path(175, y + 60, 0.088, r * 0.94),
          path(waves ? 172 : 166, y + 22, -0.036, r * 0.76),
          path(
            waves ? 154 : 153,
            y + b + (waves ? 0 : 19 * sin(i * 4.9)),
            -0.192,
            24,
          ),
          path(waves ? 181 : 171, y + b - 19, -0.33, 5),
        ],
        color,
        [x, 0, front],
      );
    }
  }
  if (knot) {
    egg(g, c, 0, 165, -128, 101, 92, 96, true);
    for (let i = 0; i < 7; i++) {
      const a = (i * tau) / 7;
      lock(
        [
          [28 * sin(a), 133, -96 + 35 * cos(a), 30],
          [74 * sin(a), 157, -121 + 72 * cos(a), 37],
          [57 * sin(a + 0.5), 224, -147 + 62 * cos(a + 0.5), 33],
          [0, 237, -139, 15],
        ],
        tint(c, 1 + 0.28 * (i % 2)),
      );
    }
    section(g, brass, [
      [118, 91, 79, 0, -106],
      [135, 87, 77, 0, -116],
    ]);
  }
  if (style === 0 || waves) {
    // Broken forehead silhouette, a forelock and two backwards-swept crests.
    const paths = [
      [
        [33, 94, 56, 53],
        [-19, 167, 89, 58],
        [-84, 162, 134, 39],
        [-104, 120, 138, 34],
        [-134, 98, 141, 26],
        [-159, 120, 129, 6],
      ],
      [
        [-33, 122, 87, 39],
        [16, 134, 98, 29],
        [60, 149, 114, 33],
        [112, 182, 84, 39],
        [157, 164, 60, 29],
        [144, 126, 59, 10],
      ],
      [
        [43, 139, 67, 39],
        [81, 132, 120, 32],
        [117, 109, 122, 33],
        [135, 64, 92, 21],
        [130, 32, 83, 3],
      ],
      [
        [9, 128, 13, 45],
        [1, 195, 64, 46],
        [-51, 218, 49, 37],
        [-97, 175, -16, 21],
      ],
      [
        [42, 142, -4, 37],
        [95, 178, -19, 46],
        [132, 149, -63, 40],
        [163, 114, -61, 8],
      ],
      [
        [-35, 149, -51, 30],
        [-88, 174, 24, 52],
        [-140, 150, 40, 38],
        [-164, 100, 69, 29],
        [-154, 71, 83, 5],
      ],
      [
        [-48, 138, 139, 25],
        [-85, 115, 161, 31],
        [-87, 68, 182, 19],
        [-128, 39, 174, 14],
        [-157, -22, 178, 11],
        [-138, -63, 172, 8],
        [-106, -51, 171, 3],
      ],
      [
        [-132, 93, 73, 15],
        [-210, 99, 130, 26],
        [-232, 42, 139, 16],
        [-209, 22, 148, 11],
        [-189, 43, 142, 4],
      ],
    ];
    for (const [i, path] of paths.entries())
      lock(path, tint(i === 1 || i === 5 ? light : c, i === 6 ? 0.78 : 1.26));
    if (!waves) {
      lock(
        [
          [105, 83, 33, 33],
          [159, 87, 65, 34],
          [193, 114, 69, 36],
          [237, 100, 57, 24],
          [259, 55, 59, 3],
        ],
        tint(c, 1.12),
      );
      lock(
        [
          [112, 30, -62, 29],
          [182, 20, -41, 35],
          [206, 57, -8, 24],
          [191, 81, 7, 4],
        ],
        c,
      );
      lock(
        [
          [-83, 159, 62, 43],
          [-170, 185, 111, 36],
          [-196, 146, 140, 31],
          [-136, 97, 169, 20],
          [-143, 66, 185, 6],
        ],
        tint(c, 1.32),
      );
    }
    if (waves)
      for (const a of [-1, 1]) {
        lock(
          [
            [a * 148, 57, 47, 26],
            [a * 158, -12, 91, 31],
            [a * 145, -95, 109, 23],
            [a * 158, -152, 73, 14],
            [a * 181, -164, 67, 3],
          ],
          light,
        );
      }
  }
}
