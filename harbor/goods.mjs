import { pigments, coinTier } from "./item-art.mjs";

// Draw on a 64-unit field. Keep a dark outside contour, broken glints
// along the upper left edge and broad shadow planes at the bottom right.
// All paths are authored here, independent of save data and item names.
const ink = "#24161b",
  dark = "#582822",
  sun = "#fff7ce";
const paint = (c) => (pigments[c] || c === "pearl" ? "url(#@" + c + ")" : c);
const shape = (d, c, edge = ink, w = 2.5) =>
  '<path d="' +
  d +
  '" fill="' +
  paint(c) +
  '" stroke="' +
  edge +
  '" stroke-width="' +
  w +
  '"/>';
const facet = (d, c) => shape(d, c, "none");
const line = (d, c, w = 1.7) => shape(d, "none", c, w);
const oval = (x, y, rx, ry, c, edge = "none", w = 2) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  rx +
  '" ry="' +
  ry +
  '" fill="' +
  paint(c) +
  '" stroke="' +
  edge +
  '" stroke-width="' +
  w +
  '"/>';
const dot = (x, y, r, c, edge, w) => oval(x, y, r, r, c, edge, w);
const at = (transform, art) =>
  '<g transform="' + transform + '">' + art + "</g>";
const repeat = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const glint = (x, y, r) =>
  at(
    "translate(" + x + " " + y + ") scale(" + r + ")",
    facet("M0 -1 .21 -.24 .86 0 .21 .21 0 1 -.2 .21 -.86 0 -.2 -.24Z", sun),
  );

function mint(tier) {
  const edge = repeat([0, 2, 4, 6][tier], (i) =>
    at(
      "translate(0 " + i * -5 + ")",
      shape("M5 43V49C6 58 41 58 41 49V43Z", "bronze") +
        line("M10 48v3m4-2v3m5-2v3m6-2v2", "#ffcd59", 2) +
        oval(23, 43, 18, 6, "brass", dark, 1.6) +
        line("M9 43Q17 36 36 41", sun),
    ),
  );
  const face =
    dot(0, 1, 20, "bronze", ink, 2.6) +
    dot(-1, -1, 19, "brass", dark, 1.4) +
    dot(-1, -1, 14.8, "bronze", "#ffe585", 1.6) +
    dot(-2, -2, 13.6, "brass", "#9a501b", 1.4) +
    // The dolphin also appears in the quay mosaic.
    shape(
      "M-13 2Q-10 -6 -4 -7L-5 -11Q1 -11 3 -7Q8 -6 9 0L12 -3 11 4 6 7 7 2Q3 -2 1 0L-3 5 -4 1 -9 1 -13 3Z",
      "#ffec91",
      "#a6561e",
      1.7,
    ) +
    dot(-7, -3, 1.15, "#864318") +
    line("M-11 7Q-4 10 3 8", "#b46524", 1.8) +
    line("M-18 -4Q-15 -16 -5 -18", sun, 2.1) +
    glint(-13, -13, 5);
  return (
    edge +
    at(
      tier
        ? "translate(41 37) rotate(-18) scale(.91)"
        : "translate(32 32) rotate(-16) scale(1.31)",
      face,
    )
  );
}
const blaze =
  shape(
    "M7 36C2 23 15 20 11 11Q17 12 18 18C24 11 23 9 22 3C36 10 35 21 32 24Q40 20 40 16C48 33 39 44 26 45Q14 47 7 36Z",
    "#e7431d",
  ) +
  facet(
    "M10 34Q10 28 15 24L17 28C18 21 29 18 26 10Q35 19 27 30Q34 29 39 24Q39 42 24 44Q12 44 10 34Z",
    "#ff9722",
  ) +
  facet("M16 38Q15 32 24 24Q23 30 27 32L32 29Q33 42 24 44Z", "#ffdf44") +
  facet("M19 40 24 33 27 41 24 44Z", sun) +
  dot(37, 9, 2, "#ffb33b") +
  dot(7, 19, 1.5, "#fff387");
const torch = at(
  "rotate(40 32 32)",
  shape("M27 19 38 19 36 62 32 66 27 63Z", "ash") +
    line("M30 37 30 61", "#eda354", 2) +
    repeat(4, (i) =>
      at(
        "translate(0 " + 4 * i + ")",
        shape("M26 40 38 37 38 41 26 44Z", i % 2 ? "bronze" : "ash", ink, 1.35),
      ),
    ) +
    shape("M25 56 38 53 38 58 26 61Z", "brass", dark, 1.6) +
    shape("M20 15 44 15 40 30 36 35 27 35 23 31Z", "ash") +
    at("translate(18 -9) scale(.61 .7)", blaze) +
    shape("M20 17Q30 21 44 17L43 23Q32 26 21 23Z", "bronze", ink, 2) +
    shape("M23 26Q31 29 41 26L40 31 24 31Z", "brass", ink, 2) +
    line("M25 20 32 21M27 28 32 29", sun),
);
const handline =
  line("M19 33C33 10 55 12 54 36", ink, 5) +
  line("M19 33C33 10 55 12 54 36", "#ffdd90", 2.4) +
  at(
    "translate(26 26) rotate(37)",
    shape(
      "M-15 -23 -7 -25 -6 -20 7 -20 9 -25 16 -24 15 -14 11 -11 11 11 15 14 16 24 8 24 6 20 -6 20 -7 25 -15 24 -16 14 -11 11 -11 -12 -15 -14Z",
      "ash",
    ) +
      line("M-12 -20V-16L-9 -14 M-12 20V15L-6 10", "#ffcb75", 2.4) +
      repeat(6, (i) =>
        at(
          "translate(0 " + (i * 4.4 - 11) + ")",
          shape(
            "M-14 -1Q-16 -6 -8 -5L11 -2Q16 -1 13 4L-11 1Z",
            "flax",
            "#834621",
            1.3,
          ) + line("M-11 -3 -3 -2", sun, 1.4),
        ),
      ) +
      line("M-7 12 5 -12", "#9c622e", 4) +
      line("M-7 11 5 -12", "#ffe4a4", 2.3),
  ) +
  shape(
    "M51 37H57V46C56 65 31 63 32 46L34 39 43 48 37 48Q42 59 50 49Z",
    "iron",
    ink,
    2.2,
  ) +
  line("M54 41Q56 56 43 57", "#eefaf7", 1.9) +
  dot(54, 35, 4.5, "brass", ink, 2) +
  dot(54, 35, 1.8, ink);

const rod =
  line("M54 8 49 42", ink, 4) +
  line("M54 8 49 42", "#ffe3a3", 1.9) +
  shape("M5 54Q19 17 53 5L56 8Q26 24 13 60Z", "brass") +
  line("M20 32Q34 14 53 7", sun, 1.8) +
  line("M23 27 28 31M35 16 38 20M45 10 47 13", dark, 3.4) +
  shape("M4 54 15 36 23 41 13 61 5 59Z", "ash") +
  line("M7 50 15 54M13 39 21 44M11 44 16 47", "#ffcb60", 2.6) +
  at(
    "rotate(10 49 44)",
    line("M49 29V59", ink, 5) +
      line("M49 29V59", "#edbc59", 2) +
      oval(49, 44, 7, 11, "wine", ink, 2.5) +
      facet("M42 43Q43 33 49 33Q55 33 56 43Z", "flax") +
      line("M43 45H55", sun, 2) +
      dot(46, 39, 2, "white"),
  );

const net =
  shape("M30 14C26 19 16 35 5 42Q9 56 38 57L58 47C47 41 42 27 37 15Z", "jade") +
  facet("M12 45 29 40 35 22 45 44 56 46 43 54 28 56Z", "#1d515f") +
  line(
    "M16 33 37 55M24 24 49 49M35 20 50 40M44 30 20 51M38 23 11 43M51 39 34 56",
    "#ffdb8c",
    2.2,
  ) +
  line("M7 42Q30 60 57 45", ink, 7) +
  line("M7 42Q30 60 57 45", "#de933e", 3.6) +
  [
    [8, 44],
    [19, 51],
    [33, 54],
    [47, 53],
    [56, 47],
  ]
    .map(
      ([x, y]) =>
        dot(x, y, 4.8, "iron", ink, 2) + dot(x - 1, y - 1.5, 1.6, sun),
    )
    .join("") +
  line("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18", ink, 6) +
  line("M32 15C17 -7 8 24 32 15C40 5 60 7 54 17Q52 21 47 18", "#ffd27a", 3) +
  shape("M26 13 39 12 40 19 26 21Z", "wine", ink, 2) +
  line("M28 15 36 14", "#ff9163");

const thyme = at(
  "rotate(36 32 32)",
  line("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25", ink, 5) +
    line("M28 62 33 10M38 60 24 28M32 55 48 23M32 46 11 25", "#baa64d", 2.9) +
    [
      [30, 42, -60],
      [34, 46, 54],
      [36, 35, 18],
      [23, 35, -42],
      [27, 29, -4],
      [41, 33, 56],
      [18, 30, -76],
      [32, 23, -41],
      [33, 19, 40],
      [45, 25, -4],
    ]
      .map(([x, y, r]) =>
        at(
          "translate(" + x + " " + y + ") rotate(" + r + ")",
          shape("M0 1Q-11 -8 0 -19Q11 -10 0 1Z", "pine", "#1b3527", 1.9) +
            line("M-1 -5 0 -15", "#c9eb8c", 1.7),
        ),
      )
      .join("") +
    [
      [31, 6],
      [15, 18],
      [44, 15],
    ]
      .map(([x, y]) =>
        at(
          "translate(" + x + " " + y + ")",
          dot(0, 0, 4, "plum", ink, 1.3) +
            dot(-3, 5, 4, "plum", ink, 1.3) +
            dot(3, 4, 3, "#f7aada", ink, 1.1) +
            dot(-1, 2, 1.7, sun),
        ),
      )
      .join("") +
    shape("M24 47 39 44 38 51 26 54Z", "bronze", dark, 1.9) +
    line("M26 49 35 47", sun, 1.8),
);
function worm(d) {
  return (
    line(d, ink, 10) +
    line(d, "#b83c3e", 7) +
    at("translate(-.65 -1)", line(d, "#ff895e", 5)) +
    '<g stroke-dasharray="1 4">' +
    line(d, "#a64031", 6) +
    "</g>" +
    at("translate(-1 -2)", line(d, "#ffc787", 1.6))
  );
}
const bait =
  shape("M11 26H52Q62 45 45 56Q31 62 17 56Q3 46 11 26Z", "bronze") +
  facet("M13 32Q21 56 44 53L40 56Q9 62 10 33Z", "#873025") +
  line("M10 40Q28 47 53 40", "#663224", 6) +
  line("M10 40Q28 47 53 40", "#ffe598", 2.3) +
  oval(31, 26, 24, 10, "bronze", ink, 2.5) +
  oval(31, 24, 22, 8, ink, "#ffbf6f", 2) +
  worm("M13 24C18 4 38 8 40 23") +
  worm("M24 24C39 8 58 21 51 36Q48 41 44 37") +
  worm("M8 46C-1 18 22 14 28 26");

function catchArt(red, cooked) {
  const fin = cooked ? "bronze" : red ? "reef" : "sea";
  const body = cooked ? "roast" : red ? "reef" : "iron";
  return at(
    "translate(32 32) rotate(-39)",
    shape(
      red
        ? "M-8 -7 -5 -20 9 -10 18 -11 12 -4 -7 -1M-13 5 -14 14 0 9M5 9 7 17 15 8"
        : "M-9 -6 -8 -15 6 -8M-8 6 -13 12 0 8",
      fin,
      ink,
      2.2,
    ) +
      shape("M-19 -2 -35 -11 -31 0 -35 11 -19 3Z", fin, ink, 2.4) +
      line("M-31 -6 -23 0 -31 6", red ? "#ffca62" : "#b2dbe1", 1.5) +
      shape(
        red
          ? "M-24 -3C-8 -11 12 -23 28 -8L34 1Q22 18 0 12L-24 3Z"
          : "M-24 -2Q9 -24 34 -1L33 2Q8 19 -24 2Z",
        body,
      ) +
      facet(
        red
          ? "M-23 -2Q15 -24 32 -1Q4 -12 -23 2Z"
          : "M-23 -1Q11 -22 33 0Q9 -7 -22 2Z",
        cooked ? "#a54524" : red ? "#c23c30" : "sea",
      ) +
      facet(
        red ? "M-18 3Q13 10 30 2Q14 20 -18 3" : "M-14 3Q13 6 29 3Q13 14 -14 3",
        cooked ? "#ffd676" : "#ffefd0",
      ) +
      (cooked
        ? line("M-11 -4 -8 5M-3 -7 1 7M6 -8 10 6", "#72301f", 3.3) +
          line("M-9 -4 -7 2M-1 -6 2 4M8 -7 11 4", "#ffe692", 1.5)
        : red
          ? line("M-18 -2Q-4 -6 13 -6M-19 1Q2 -2 12 -1", "#ffdf63", 2.1) +
            line("M30 5q-2 10 -12 11M31 5q0 9 -6 12", "#f5aa52", 1.9)
          : line("M-16 -2Q0 -9 14 -7", "#79ecff", 2.8) +
            line("M-12 0 10 -3", "#fffde8", 2.1) +
            repeat(5, (i) => dot(-10 + i * 5, 1.9, 1.1, "#578189"))) +
      shape(
        "M13 -8Q9 0 16 8L20 7Q13 2 15 -7",
        cooked ? "#ffc76d" : sun,
        red || cooked ? dark : "#294556",
        1.3,
      ) +
      shape("M11 1 -1 9 3 3Z", fin, red || cooked ? dark : "#284763", 1.5) +
      dot(23, -2, 5.3, cooked ? "#ffc15a" : sun, ink, 1.4) +
      dot(23.5, -2, 3.4, "#17202c") +
      dot(22, -3.2, 1.3, "white") +
      line("M29 2 33 1", ink, 1.6) +
      line("M-5 " + (red ? "-10Q6 -15 16 -13" : "-8Q5 -12 14 -9"), sun, 1.6),
  );
}

const octopus =
  [
    "M24 30C3 22 1 40 12 37",
    "M40 31C59 23 62 41 52 37",
    "M26 33C-3 42 14 60 19 49",
    "M39 33C65 46 49 55 46 48",
    "M30 33C17 55 30 62 31 53",
    "M34 33C35 53 48 60 51 56",
  ]
    .map(
      (d, i) =>
        line(d, ink, 10) +
        line(d, i < 2 ? "#b84056" : "#e16464", 6.4) +
        at("translate(-.5 -1.3)", line(d, "#ffad81", 2)),
    )
    .join("") +
  shape("M19 28C8 9 24 1 34 4Q55 10 45 29Q48 41 33 41Q17 42 19 28Z", "rose") +
  facet("M18 25Q15 9 32 7Q19 16 22 26Z", "#ffa473") +
  line("M21 16Q25 9 32 10", "#ffdfb6", 3) +
  [23, 39]
    .map(
      (x) =>
        dot(x, 29, 5.3, "brass", "#662438", 2) +
        oval(x, 29, 3.6, 1.9, ink) +
        dot(x - 1, 28, 1, sun),
    )
    .join("") +
  [
    [28, 14],
    [33, 13],
    [19, 21],
    [43, 19],
    [16, 42],
    [12, 46],
    [41, 46],
    [26, 50],
    [53, 44],
  ]
    .map(([x, y]) => dot(x, y, 1.6, "#ffc399"))
    .join("");

const pearl =
  dot(31, 34, 22, "pearl", ink, 3) +
  line("M12 36Q11 21 25 16", "#fff6da", 2.6) +
  facet("M17 44Q30 58 48 42Q34 62 17 44", "#ffc49b") +
  oval(24, 25, 6, 5, "white") +
  dot(18, 34, 2, sun) +
  glint(48, 12, 10) +
  glint(56, 22, 4);

const skewer = at(
  "translate(32 32) rotate(42)",
  shape("M-3 36V-28L0 -38 3 -28 3 36Z", "flax") +
    repeat(3, (i) =>
      at(
        "translate(0 " + (i * 17 - 19) + ") rotate(" + (i % 2 ? -9 : 6) + ")",
        shape("M-11 5 -16 0 -13 -7 -4 -9 9 -7 15 -3 13 6 6 10 -6 9Z", "wine") +
          facet("M-14 0 -12 -6 -4 -8 9 -6 13 -2 5 2 -9 3Z", "roast") +
          line("M-10 -4 -5 -5 2 -4", sun, 1.8) +
          line("M-7 5 -5 8M1 4 3 8M8 2 10 5", "#72232a", 2.3) +
          dot(-9, 0, 2, "#ffbea1", dark, 1) +
          dot(-3, 0, 1.7, "#ffc994", dark, 0.9) +
          (i < 2 ? facet("M-6 9 -13 5 0 7 13 3 9 10Z", "pine") : ""),
      ),
    ),
);

const obols = [0, 1, 2, 3].map(mint);
function blade(kind, metal = false) {
  const dagger = kind === "dagger",
    large = kind === "longSword",
    y = dagger ? 35 : large ? 43 : 40;
  const tip = dagger ? 13 : 2;
  return at(
    "rotate(43 32 32)",
    shape("M28 " + y + "h8v" + (58 - y) + "h-8Z", "ash") +
      line("M29 " + (y + 5) + "l6 -2 m-6 7 6 -2 m-6 7 6 -2", "#ffcd7d", 1.6) +
      dot(32, 58, 4.1, "brass", ink, 2) +
      shape(
        "M26 " +
          y +
          " L" +
          (dagger ? 23 : 26) +
          " " +
          (tip + 12) +
          " 32 " +
          tip +
          " " +
          (dagger ? 41 : 38) +
          " " +
          (tip + 12) +
          " 38 " +
          y +
          "Z",
        metal ? "iron" : "ash",
      ) +
      facet(
        "M27 " +
          (y - 1) +
          "L" +
          (dagger ? 25 : 27) +
          " " +
          (tip + 12) +
          " 32 " +
          (tip + 3) +
          " 31 " +
          (y - 1) +
          "Z",
        metal ? sun : "#ffe4a5",
      ) +
      line(
        "M34 " + (tip + 15) + "l1 " + (y - tip - 18),
        metal ? "#526880" : "#71301a",
        1.35,
      ) +
      at(
        "translate(32 " + y + ")",
        shape(
          large ? "M-16 4l2-8 14 2 14-2 2 8L0 2Z" : "M-12 2v-6l12 2 12-2v6Z",
          "bronze",
        ) + dot(0, 0, 3.6, large ? "wine" : "jade", ink, 1.5),
      ),
  );
}
const buckler =
  dot(32, 32, 26, "bronze", ink, 3) +
  dot(32, 32, 21, "ash", dark, 2) +
  line("M22 14v36 M32 11v42 M42 14v36", dark, 1.5) +
  line("M24 15v34 M44 16v32", "#f6b96b", 1.3) +
  repeat(8, (i) =>
    at("rotate(" + i * 45 + " 32 32)", dot(32, 8, 1.45, sun, dark, 0.8)),
  ) +
  dot(32, 32, 11, "bronze", ink, 2) +
  dot(32, 32, 7, "brass", dark, 1.3) +
  glint(29, 28, 3);
const heart =
  shape(
    "M32 56C22 48 4 34 5 21Q6 8 18 8Q27 8 32 17Q37 7 46 8Q60 10 59 23Q58 36 32 56Z",
    "wine",
    ink,
    3,
  ) +
  facet("M10 23Q13 10 21 13L16 17L13 26Z", "#ffcd9c") +
  glint(15, 18, 4);
function cut(cooked) {
  const bone = cooked ? "#f7ce8d" : "#ffedc6";
  return (
    shape(
      "M32 20Q45 16 49 9C52 2 60 6 58 12Q62 17 55 19L38 26Z",
      "flax",
      ink,
      2.6,
    ) +
    line("M43 18L53 11", sun, 2.8) +
    shape(
      "M6 36Q6 21 24 16L40 15Q53 15 52 31Q50 47 36 55C24 62 5 54 6 43Z",
      cooked ? "roast" : "wine",
      ink,
      3,
    ) +
    shape(
      "M6 36C5 23 20 14 34 14C46 12 54 17 51 29Q46 45 33 50C19 54 7 48 6 36Z",
      bone,
      dark,
      1.8,
    ) +
    shape(
      "M12 34Q12 24 28 20Q46 15 46 25Q44 37 33 43C23 48 11 43 12 34Z",
      cooked ? "roast" : "wine",
      dark,
      1.6,
    ) +
    (cooked
      ? line("M18 31L23 40M24 25L31 38M32 22L38 33", "#68261b", 3.5) +
        line("M15 46Q23 50 30 47", sun, 1.7)
      : line("M12 34Q17 30 23 34Q32 40 45 26M22 34L26 27", "#ffb697", 2.1) +
        line("M16 34Q16 40 25 41", "#ff897a", 1.9) +
        line("M21 22Q27 18 36 17", sun, 2.5)) +
    line("M17 51L18 53M23 53L24 55", dark, 1.4)
  );
}
const itemArt = {
  dagger: blade("dagger"),
  shortSword: blade("shortSword"),
  longSword: blade("longSword"),
  shield: buckler,
  ash:
    shape(
      "M4 46L11 39L16 37L22 26L30 23L40 25L47 36L54 38L61 47L52 51L36 55L23 53L11 51Z",
      "#817b82",
      ink,
      3,
    ) +
    facet(
      "M6 46L13 39L17 38L23 27L31 24L39 26L32 30L36 34L25 33L26 38L17 39L21 43Z",
      "#e7dcd0",
    ) +
    facet("M26 51L37 43L42 45L48 37L55 41L58 47L40 52Z", "#524953") +
    shape("M22 26L21 19L27 14L40 19L39 28L31 31Z", "#413c47") +
    facet("M22 20L27 15L38 19L31 23Z", "#aba6a4") +
    line("M23 23L29 26L32 25M36 26L38 22M42 40L48 38", "#ff8338", 2.5) +
    line("M17 46L21 45M30 41L34 40", sun, 2) +
    dot(42, 12, 2.3, "#ffbd4c", dark, 1) +
    dot(18, 10, 1.7, "#ff8d51", ink, 1),
  pork: cut(false),
  chop: cut(true),
  tusk:
    shape("M13 6L34 13Q32 44 56 49Q36 61 19 43Q6 31 13 6Z", "flax", ink, 3) +
    facet("M16 16Q13 39 38 48Q22 38 23 18Z", sun) +
    facet("M12 11L33 17L31 24L11 18Z", "#c08c50") +
    line("M12 18L31 24M12 13L32 19", dark, 1.5) +
    shape(
      "M12 8Q13 3 25 7Q37 11 34 15Q32 18 21 14Q11 11 12 8Z",
      "#dda663",
      ink,
      2.4,
    ) +
    at("rotate(18 23 11)", oval(23, 10.7, 5, 1.45, dark)) +
    line("M26 28Q28 45 46 49", "#b58053", 1.45),
  coin: obols[2],
  torch,
  line: handline,
  rod,
  net,
  bait,
  thyme,
  fish: catchArt(false, false),
  mullet: catchArt(true, false),
  octopus,
  pearl,
  grilled: catchArt(false, true),
  roast: catchArt(true, true) + at("translate(25 30) scale(.51)", thyme),
  skewer,
};
const gradients = Object.fromEntries(
  Object.entries(pigments).map(([name, colors]) => [
    name,
    '<linearGradient id="@' +
      name +
      '" x1=".18" y1="0" x2=".61" y2="1">' +
      colors
        .map(
          (c, i) =>
            '<stop offset="' +
            [0, 0.31, 0.72, 1][i] +
            '" stop-color="' +
            c +
            '"/>',
        )
        .join("") +
      "</linearGradient>",
  ]),
);
gradients.pearl =
  '<radialGradient id="@pearl" cx=".38" cy=".29" r=".74"><stop stop-color="#fffef3"/><stop offset=".29" stop-color="#ffe5db"/><stop offset=".57" stop-color="#f7a3a2"/><stop offset=".82" stop-color="#a05680"/><stop offset="1" stop-color="#e0a4d8"/></radialGradient>';

// Use the same materials for the fittings on the HUD, with fewer
// interior cuts so that they still read on the narrow tab strip.
const bag =
  line("M19 24V13Q19 5 32 5T45 13V24", ink, 10) +
  line("M19 24V13Q19 5 32 5T45 13V24", "#ce7e3f", 5) +
  line("M22 8Q27 4 39 7", sun, 2) +
  shape("M7 23Q13 12 51 17L58 48 52 56 12 58 5 52Z", "ash", ink, 3) +
  shape("M11 25H51L50 53Q36 58 13 54Z", "bronze", dark, 2) +
  line("M16 41V51L44 50", "#f9ae5a", 2) +
  shape("M6 18Q25 11 55 17L52 35Q30 46 7 34Z", "bronze", ink, 3) +
  line("M11 20Q25 16 49 19", "#ffe299", 2.4) +
  shape("M26 15H37L36 47 31 52 26 47Z", "ash", dark, 2) +
  shape("M21 29H41V42H21Z", "brass", ink, 2.6) +
  line("M27 35H35", dark, 4) +
  dot(13, 29, 2.2, sun) +
  dot(46, 29, 2.2, sun);
const gear =
  shape(
    "M14 8 23 4Q33 16 41 4L51 9 57 24 48 32 50 53 32 60 13 53 16 32 6 23Z",
    "bronze",
    ink,
    3,
  ) +
  shape("M18 6Q32 20 46 6L44 18 32 26 20 18Z", ink, dark, 2) +
  shape(
    "M14 8 21 5Q21 14 32 20Q44 13 43 5L51 9Q48 18 56 25L48 34 32 31 15 34 7 25Q16 20 14 8Z",
    "brass",
  ) +
  facet("M32 21 30 29 10 29 15 33 32 30 47 34 53 28 34 29Z", "#924423") +
  line("M12 25 18 19 25 23M37 22 45 19 48 22", sun, 2.7) +
  line("M16 37 32 42 48 37M16 45 32 50 48 45", dark, 5) +
  line(
    "M16 36 32 41 48 36M16 44 32 49 48 44M16 52 32 57 48 52",
    "#ffcf72",
    2.8,
  );
const sandals =
  shape(
    "M12 9Q19 5 33 9L30 32Q35 37 50 40Q61 44 56 54L48 58 7 56 6 44 12 32Z",
    "ash",
    ink,
    3,
  ) +
  shape("M7 46Q31 51 57 47L56 54 48 58 7 56Z", "bronze") +
  line(
    "M12 16 32 16M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",
    dark,
    7,
  ) +
  line(
    "M12 15 32 15M11 25 31 25M12 28 29 45M29 28 12 45M42 39 38 48",
    "#eca052",
    4,
  ) +
  dot(21, 36, 4, "brass", dark, 1.8) +
  line("M9 50Q31 55 54 51", "#ffda89", 2);
const journalOpen =
  shape("M13 6H53Q60 7 59 20H9Q5 8 13 6Z", "ash", ink, 3) +
  shape("M12 6H53Q44 7 49 33T40 57H11Q20 54 15 29T12 6Z", "flax", ink, 3) +
  shape("M6 44H37Q35 53 42 57H10Q3 57 6 44Z", "bronze", ink, 2.6) +
  line("M21 16H40M22 23H41M23 30H33", "#9b4d2b", 3) +
  shape("M40 40 35 61 45 57 53 61 52 42Z", "wine") +
  dot(46, 41, 11, "wine", ink, 2.3) +
  dot(46, 41, 7, "#98282b", "#ff9b46", 2.4) +
  glint(46, 41, 5);
const places =
  shape("M5 13 23 5 40 12 57 6 59 51 42 59 24 52 6 59Z", "flax", ink, 3) +
  facet("M7 37 16 27 27 29 39 37 48 31 57 17 58 50 42 58 23 50 7 57Z", "jade") +
  line("M23 7 24 52M40 13 42 57", "#66492d", 2.6) +
  line("M8 35 16 26 27 29 38 36 48 30", "#fff9ce", 2.2) +
  line("M14 21 22 24 33 18 46 33", "#833d27", 2.5) +
  line("M39 28 53 42M39 42 53 28", "#8a2422", 7) +
  line("M39 27 53 41M39 41 53 27", "#f56037", 3);
const skills =
  ["wine", "jade", "brass"]
    .map((c, i) =>
      at(
        "translate(" + (6 + i * 18) + " 0)",
        shape("M0 54V" + (33 - i * 13) + "h14V54Z", c, ink, 2.8) +
          line("M3 50V" + (36 - i * 13) + "h8", sun, 1.9),
      ),
    )
    .join("") + shape("M4 53H60L56 59H6Z", "bronze", ink, 2);
const info =
  dot(32, 32, 27, "brass", ink, 3) +
  dot(32, 32, 22, "jade", dark, 2.5) +
  line("M23 24C23 11 42 11 42 23C42 31 31 30 31 37", ink, 10) +
  line("M23 23C23 10 42 10 42 22C42 30 31 29 31 36", sun, 6) +
  dot(31, 46, 4.6, sun, ink, 1.9);
const Fishing =
  at("translate(-1 9) scale(1 .83)", catchArt(false, false)) +
  line("M6 50Q11 45 18 50T30 50T42 50T55 50", ink, 7) +
  line("M6 49Q11 44 18 49T30 49T42 49T55 49", "#70ded7", 4);
const Cooking =
  at("translate(5 1) scale(1.12 1.11)", blaze) +
  line("M10 46 54 56M54 46 10 56", ink, 10) +
  line("M10 46 54 56M54 46 10 56", "#c17939", 5) +
  dot(10, 55, 4, "brass", dark, 1.6) +
  dot(54, 55, 4, "brass", dark, 1.6);

const art = {
  bank:
    shape("M5 23Q5 11 13 11H51Q59 11 59 23V52H5Z", "jade", ink, 3) +
    shape("M5 24H59V31H5ZM7 47H57V52H7Z", "bronze") +
    shape("M11 12H17V52H11ZM47 12H53V52H47Z", "brass", ink, 2) +
    dot(32, 30, 12, "brass", ink, 2) +
    line("M26 35L32 23L38 35", dark, 3) +
    glint(25, 23, 4),
  thrust:
    at("translate(5 -5) scale(.98)", blade("dagger", true)) +
    line("M24 17L38 4M45 29L60 14M13 37L4 46", ink, 5) +
    line("M24 17L38 4M45 29L60 14M13 37L4 46", "#ffc475", 2.5),
  slash:
    shape("M7 5Q70 20 56 59Q55 28 7 5Z", "roast", ink, 2) +
    at("rotate(-77 32 32)", blade("shortSword", true)),
  balanced:
    at("translate(-1 7) scale(.82)", buckler) +
    at("translate(14 0) scale(.86)", blade("shortSword", true)),
  guard:
    buckler +
    line("M17 34L28 44L49 20", ink, 8) +
    line("M17 34L28 44L49 20", sun, 4),
  ...itemArt,
  Attack: blade("shortSword", true),
  Strength:
    shape(
      "M6 34L14 23L24 28L28 36Q35 26 46 33L41 21L31 21L30 11L43 6L51 10L59 39Q52 56 29 56L9 48Z",
      "bronze",
      ink,
      3,
    ) +
    line("M27 36Q30 46 43 40M42 21L49 18M34 11L37 16", dark, 2) +
    facet("M29 37Q39 29 44 36L37 35Z", sun),
  Defense: buckler,
  Vitality: heart,
  combat:
    at("translate(64 0) scale(-1 1)", blade("shortSword", true)) +
    blade("longSword", true),
  hunt:
    shape(
      "M5 33L13 32L22 22L18 11L32 17L42 15L55 23L59 39L43 48L19 46L7 41Z",
      "ash",
      ink,
      3,
    ) +
    shape("M4 32L16 30L18 41L6 43Z", "rose") +
    dot(24, 28, 3, sun, ink, 1.6) +
    shape("M20 40L14 36L13 28Q8 42 20 46Z", "flax", ink, 1.6) +
    line("M35 20L46 27M39 18L50 25", dark, 2),

  bag,
  gear,
  sandals,
  journalOpen,
  places,
  skills,
  info,
  Fishing,
  Cooking,
};
let instance = 0;
export function icon(id, qty) {
  const drawing = id === "coin" && qty != null ? obols[coinTier(qty)] : art[id];
  if (typeof drawing !== "string") throw Error("Missing icon " + id);
  const fills = new Set(Array.from(drawing.matchAll(/#@(\w+)/g), (m) => m[1]));
  const defs = Array.from(fills, (id) => gradients[id]).join("");
  return (
    '<svg aria-hidden="true" viewBox="0 0 64 64"><defs>' +
    defs +
    '</defs><g stroke="none" stroke-linecap="round" stroke-linejoin="round">' +
    drawing +
    "</g></svg>"
  ).replaceAll("@", "obol" + ++instance + "-");
}
