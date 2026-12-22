// Slot engraving, grid column and row. Keep these in the same positions on
// every build, even before that character has found a wearable item.
export const fittings = {
  head: [
    "Head",
    2,
    1,
    "M7 18V12A9 9 0 0 1 25 12V18L22 28L18 24V18L24 14L17 15L16 21L15 15L8 14L14 18V24L10 28Z M8 10Q16 6 24 10",
  ],
  cape: [
    "Cape",
    1,
    2,
    "M11 5L16 8L21 5Q23 19 28 26Q20 30 16 25Q12 30 4 26Q10 15 11 5Z M15 14L12 24M18 16L21 25",
  ],
  neck: ["Neck", 2, 2, "M5 6Q6 20 16 19Q26 20 27 6M16 16L21 22L16 28L11 22Z"],
  ammo: [
    "Ammo",
    3,
    2,
    "M6 15L19 21L13 30L5 26Z M10 16L19 4L19 9L23 7L14 18 M16 19L25 7L25 12L29 10L21 20",
  ],
  weapon: [
    "Weapon",
    1,
    3,
    "M9 19L22 4L29 3L28 10L13 23ZM5 16L16 27M10 22L4 28M3 26L6 29M12 20L25 7",
  ],
  body: [
    "Body",
    2,
    3,
    "M6 5L12 3Q16 10 20 3L26 5L29 12L24 16L23 28L16 30L9 28L8 16L3 12ZM9 12L16 15L23 12M10 23L22 23",
  ],
  offhand: [
    "Off hand",
    3,
    3,
    "M16 3A13 13 0 1 1 15.99 3ZM16 6A10 10 0 1 1 15.99 6ZM16 12A4 4 0 1 1 15.99 12Z",
  ],
  waist: [
    "Waist",
    2,
    4,
    "M3 11Q16 14 29 11V21Q16 24 3 21ZM11 11H21V23H11ZM17 17H23",
  ],
  legs: [
    "Legs",
    2,
    5,
    "M8 5Q16 8 24 5L29 23L26 27H19L16 19L13 27H6L3 23ZM7 9Q16 12 25 9M11 12L8 24M21 12L24 24",
  ],
  hands: [
    "Hands",
    1,
    5,
    "M9 27L6 18L2 12L4 10L10 15L8 5L11 4L14 13L14 3L17 3L18 13L20 5L23 6L22 15L26 9L28 11L23 22L22 28ZM9 23H22",
  ],
  feet: [
    "Feet",
    2,
    6,
    "M5 24L15 17V6L26 4L24 18L27 23L26 27H5Q2 26 5 24ZM16 10L25 9M15 15L24 14M12 20L15 26",
  ],
  ring: [
    "Ring",
    3,
    5,
    "M10 10A10 10 0 1 0 22 10M10 14A7 7 0 1 0 22 14M8 8L12 3H20L24 8L16 16ZM9 8H23",
  ],
};
export function engraving(path) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="' + path + '"/></svg>'
  );
}
