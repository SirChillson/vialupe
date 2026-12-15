const colors = {
  gold: ["#fff1a1", "#d99a36", "#844516"],
  silver: ["#fffef2", "#a8c4ce", "#4c647c"],
  leather: ["#e8a258", "#a5532a", "#56251b"],
  red: ["#ff8c57", "#cc392b", "#771529"],
  blue: ["#cefffc", "#65cef4", "#2a5697"],
  green: ["#d7e780", "#85af4a", "#405722"],
  purple: ["#edace6", "#ab59af", "#542c6f"],
  bone: ["#fffad2", "#ebcf8c", "#ac7144"],
};
export const defs =
  '<svg style="position:absolute;height:0;width:0"><defs>' +
  Object.entries(colors)
    .map(
      ([id, c]) =>
        '<linearGradient id="i' +
        id +
        '" x1="0" y1="0" x2="0.65" y2="1">' +
        c.map((a, i) => '<stop offset="' + i / 2 + '" stop-color="' + a + '"/>').join("") +
        "</linearGradient>",
    )
    .join("") +
  "</defs></svg>";
const paint = (c) => (colors[c] ? "url(#i" + c + ")" : c);
const path = (c, d, w = 2) =>
  '<path fill="' + paint(c) + '" stroke-width="' + w + '" d="' + d + '"/>';
const ellipse = (c, x, y, r, h = r, w = 2) =>
  '<ellipse fill="' +
  paint(c) +
  '" cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  r +
  '" ry="' +
  h +
  '" stroke-width="' +
  w +
  '"/>';
const line = (d, c = "#fff1ad", w = 1.6) =>
  '<path fill="none" stroke="' + c + '" stroke-width="' + w + '" d="' + d + '"/>';
const circle = (...a) => ellipse(...a);
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const blade =
  path("silver", "M21 38L46 9L59 5L55 18L26 43Z") +
  path("#677e8b", "M24 41L57 8L53 17L27 42Z", 0) +
  path("leather", "M7 51L19 37L26 44L12 57Z") +
  path("gold", "M11 32L16 30L34 48L32 53L26 50L14 38Z") +
  ellipse("gold", 9, 55, 5);
const helmet =
  path("red", "M27 24L29 14L24 11L34 4Q50 -2 60 13L55 18Q49 9 40 14L36 22Z") +
  path("gold", "M8 36Q8 15 30 14Q51 13 53 35L48 41L48 55L38 61L34 43L26 41L23 61L13 56L13 42Z") +
  path("#291c19", "M12 35L29 40L47 34L43 41L34 44L31 54L26 44L16 42Z") +
  path("gold", "M7 32Q26 29 51 31L54 36L33 40L30 53L27 40L7 37Z") +
  line("M14 28Q18 19 29 18M11 34L27 35");
const grapes =
  path("green", "M29 22Q7 22 9 5Q27 4 30 17Q40 2 57 9Q54 20 34 21Z") +
  line("M30 25L34 4", "#824e28", 4) +
  repeat(4, (i) =>
    repeat(4 - i, (j) => ellipse("purple", 14 + i * 6 + 12 * j, 24 + i * 10, 7, 7, 1.4)),
  );
const shield =
  path("gold", "M7 14L32 4L57 14Q56 47 32 60Q8 47 7 14Z") +
  path("blue", "M14 19L32 11L50 19Q49 42 32 52Q15 42 14 19Z") +
  path("gold", "M32 15L35 28L45 31L35 34L32 46L29 34L19 31L29 28Z", 1);
const bow =
  path("gold", "M8 9Q34 8 45 19Q56 30 55 56L49 47Q48 32 39 25Q32 15 17 15Z") +
  line("M9 9L55 55", "#f8dea0", 2) +
  line("M10 54L51 13", "#f7bb69", 4) +
  path("silver", "M40 11L60 4L53 24L49 15Z") +
  path("red", "M8 45L18 39L24 46L18 56L5 59Z");
const amphora = (c) =>
  path("gold", "M20 21C-1 9 6 40 16 41L18 34Q5 19 20 26M44 21C65 9 58 40 48 41L46 34Q59 19 44 26") +
  path(c, "M22 8L42 8L40 19Q60 30 38 53L41 59L23 59L26 53Q4 30 24 19Z") +
  path("gold", "M20 6H44V12H20ZM15 28H49L48 33H16ZM21 45H43L40 49H24Z", 1.4) +
  line("M21 36L23 41M28 16L27 20");
const armor =
  path("bone", "M20 9L7 14L1 26L11 33L16 24L15 55Q32 61 49 55L48 24L53 33L63 26L57 14L44 9Z") +
  path("gold", "M16 6L26 8Q32 21 38 8L48 6L45 22L49 32L45 49H19L15 32L19 22Z") +
  path("leather", "M16 39L48 39L47 45H17Z") +
  path("gold", "M27 37H37V47H27Z") +
  line("M23 17Q32 27 41 17M20 30L28 32M44 30L37 32");
const icons = {
  blade,
  knife: blade,
  helmet,
  armor,
  tunic: armor,
  bow,
  shield,
  grapes,
  bag:
    path("leather", "M21 18L21 9Q32 1 43 9L43 18L37 16V12H27V18Z") +
    path("leather", "M10 26Q8 11 32 13Q55 11 54 27L59 48L53 56Q32 62 11 56L5 48Z") +
    path("leather", "M11 18Q31 11 53 18L55 34Q32 45 9 34Z") +
    path("gold", "M26 31H38V45H26Z") +
    path("leather", "M30 34H34V40H30Z", 1) +
    line("M16 22Q28 17 48 21M14 42L15 51", "#ffc679"),
  star:
    path("gold", "M32 1L39 24L61 31L39 38L32 61L25 38L3 31L25 24Z") +
    path("bone", "M32 14L35 28L48 31L35 34L32 48L29 34L16 31L29 28Z", 0),
  coin: repeat(3, (i) =>
    repeat([3, 5, 2][i], (j) => {
      let x = [16, 43, 29][i],
        y = [43, 32, 54][i] - j * 5;
      return (
        ellipse("gold", x, y, 13, 6, 1.4) +
        ellipse("gold", x, y - 3, 13, 6, 1.3) +
        ellipse("gold", x, y - 3, 8, 3, 0.7)
      );
    }),
  ),
  scroll:
    path("bone", "M12 6H51Q62 9 58 23H42L39 55Q37 61 28 59H9Q1 56 5 43H12Z") +
    path("bone", "M9 8H51Q44 10 45 19L42 52Q42 62 30 59L11 55L15 21Q16 12 9 8Z") +
    path("bone", "M4 44H32Q28 57 39 57L14 59Q2 58 4 44Z") +
    line("M20 19H40M19 25H37M18 31H29", "#93603b", 2) +
    ellipse("red", 38, 40, 8),
  shrine:
    path("bone", "M5 49H59V55H5ZM2 55H62V60H2Z") +
    repeat(4, (i) => path("bone", "M" + (9 + 13 * i) + " 21h7v28h-7z")) +
    path("gold", "M2 19L32 3L62 19V25H2Z") +
    ellipse("gold", 32, 15, 5),
  skills:
    repeat(
      2,
      (k) =>
        '<g transform="' +
        (k ? "translate(64 0) scale(-1 1)" : "") +
        '">' +
        line("M31 57Q2 44 14 15", "#be8239", 3) +
        repeat(
          5,
          (i) =>
            '<g transform="translate(' +
            (12 + Math.pow(i - 1, 2) * 1.4) +
            " " +
            (13 + i * 9) +
            ") rotate(" +
            (-12 - 10 * i) +
            ')">' +
            path("gold", "M0 3Q-8 -3 -4 -11Q4 -6 0 3Q3 -8 12 -9Q10 1 0 3Z", 1) +
            "</g>",
        ) +
        "</g>",
    ) + ellipse("gold", 32, 55, 5),
  fig:
    path("purple", "M25 7Q39 8 41 21C67 48 40 59 27 57C4 55 3 32 22 21Z") +
    path("green", "M30 15Q47 0 57 9Q52 21 30 15Z") +
    path("bone", "M40 21C36 29 18 38 30 52C37 62 56 55 56 44Q56 32 40 21Z") +
    path("red", "M41 29C16 57 64 58 41 29Z", 1),
  bread:
    path("gold", "M7 51Q-3 39 25 15C46 -3 70 13 53 36Q26 65 7 51Z") +
    line("M13 30Q24 27 25 41M23 20Q34 17 36 31M34 13Q43 10 46 21", "#8b481e", 4) +
    line("M13 33Q20 32 22 41M23 23Q31 22 33 31M34 16L42 22", "#ffe69a", 3),
  wine: amphora("red"),
  skin: amphora("leather"),
  water:
    path("blue", "M24 10H40V24C70 44 43 64 23 57C9 52 7 36 24 24Z") +
    path("bone", "M21 9H43V16H21Z") +
    path("leather", "M25 3H39V9H25Z") +
    line("M21 37L19 44M29 19V25", "#fff", 4),
  pick:
    path("leather", "M4 54L43 14L50 21L11 61Z") +
    path("silver", "M6 7Q45 -1 58 54L38 27L27 20Z") +
    path("gold", "M30 22L41 11L51 21L40 31Z"),
  roast:
    path("bone", "M19 36L8 46Q0 47 4 53L10 55Q14 63 20 58L19 52L31 41Z") +
    path("leather", "M18 40Q12 23 34 10Q59 -2 59 24Q54 47 30 48Z") +
    line("M24 30Q28 22 38 16", "#ffc47f", 4),
  fish:
    path("silver", "M20 36Q21 9 60 6Q59 38 26 44L18 58L13 48L3 43Z") +
    ellipse(darkColor(), 49, 16, 3),
  wand: line("M9 56L47 17", "#efbd68", 7) + path("blue", "M33 14L52 3L60 17L44 30Z"),
  net:
    path("bone", "M9 8L55 8L53 39L31 56L7 40Z") +
    repeat(4, (i) => line("M" + (13 + i * 11) + " 10v31M9 " + (14 + i * 8) + "h42", "#623f28", 2)),
  incense:
    repeat(3, (i) => line("M32 55L" + (15 + 17 * i) + " 6", "#ebb876", 4)) +
    path("gold", "M8 38H56L42 52L48 58H16L22 52Z"),
  owl:
    ellipse("gold", 32, 34, 21, 24) +
    ellipse("bone", 22, 27, 12) +
    ellipse("bone", 42, 27, 12) +
    ellipse("#39291b", 22, 27, 5) +
    ellipse("#39291b", 42, 27, 5) +
    path("leather", "M27 37H37L32 45Z"),
  heart:
    path("red", "M32 56Q-10 27 9 12Q21 3 32 18Q43 3 55 12Q74 27 32 56Z") +
    line("M12 24Q12 16 18 16", "#ffbd96", 4),
  settings:
    repeat(
      8,
      (i) =>
        '<g transform="rotate(' +
        i * 45 +
        ' 32 32)">' +
        path("gold", "M25 4H39L42 24H22Z", 0) +
        "</g>",
    ) +
    ellipse("gold", 32, 32, 21, 21, 0) +
    ellipse("#231d1b", 32, 32, 10),
  sound:
    path("gold", "M7 24H18L35 9V55L18 40H7Z") +
    line("M43 20Q55 32 43 44M49 11Q69 32 49 53", "#ffdb89", 4),
  map:
    path("bone", "M6 12L23 6L42 13L58 6V51L42 59L23 51L6 57Z") +
    line("M23 7V51M42 14V58", "#936440", 3) +
    line("M29 22L38 35M38 22L29 35", "#b93f26", 4),
};
function darkColor() {
  return "#281915";
}
icons.mute = icons.sound + line("M7 7L56 56", "#e14d34", 6);
for (let k of ["tin", "copper"])
  icons[k] = repeat(3, (i) =>
    path(
      k === "tin" ? "silver" : "leather",
      "M" + [4, 28, 15][i] + " " + [42, 42, 23][i] + "l8 -12l15 2l5 14l-18 10l-10 -5Z",
    ),
  );
export const icon = (id) =>
  '<svg class="icon" aria-hidden="true" viewBox="0 0 64 64" stroke="#341c13" stroke-linecap="round" stroke-linejoin="round">' +
  (icons[id] || icons.star) +
  "</svg>";
