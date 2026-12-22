import { equipError } from "./materials.mjs";
// Persistent IDs are independent of the material and display names.
export const styles = {
  Attack: { name: "Accurate", move: "Thrust", bonus: 3 },
  Strength: { name: "Aggressive", bonus: 3 },
  Defense: { name: "Defensive", bonus: 3 },
};
// Attack selection determines both the defense tested and XP destination.
// Families can share animations while selecting different forms of contact.
const hands = {
  Attack: ["Jab", "crush"],
  Strength: ["Cross", "crush"],
  Balanced: ["Spar", "crush"],
  Defense: ["Guard", "crush"],
};
const point = {
  Attack: ["Thrust", "stab"],
  Strength: ["Drive", "stab"],
  Balanced: ["Lunge", "stab"],
  Defense: ["Parry", "stab"],
};
const blade = {
  Attack: ["Thrust", "stab"],
  Strength: ["Slash", "slash"],
  Balanced: ["Lunge", "stab"],
  Defense: ["Parry", "slash"],
};
const heavy = {
  Attack: ["Thrust", "stab"],
  Strength: ["Cleave", "slash"],
  Balanced: ["Sweep", "slash"],
  Defense: ["Guard", "slash"],
};
export const weapons = {
  fists: {
    family: "unarmed",
    moves: hands,
    name: "Unarmed",
    hands: 0,
    ticks: 4,
    accuracy: 0,
    power: 0,
    reach: 1.34,
  },
  dagger: {
    family: "dagger",
    moves: point,
    material: "wood",
    name: "Wooden dagger",
    hands: 1,
    ticks: 3,
    accuracy: 10,
    power: 1,
    reach: 1.49,
    length: 0.335,
  },
  shortSword: {
    family: "shortSword",
    moves: blade,
    material: "wood",
    name: "Wooden short sword",
    hands: 1,
    ticks: 4,
    accuracy: 18,
    power: 2,
    reach: 1.63,
    length: 0.63,
  },
  longSword: {
    family: "longSword",
    moves: heavy,
    material: "wood",
    name: "Wooden longsword",
    hands: 2,
    ticks: 6,
    accuracy: 24,
    power: 4,
    reach: 1.79,
    length: 0.98,
  },
};
export const shield = {
  name: "Wooden shield",
  material: "wood",
  slot: "offhand",
  defenses: { stab: 24, slash: 26, crush: 18 },
  about: "Strapped willow planks. Requires a one-handed weapon.",
};
export const kit = ["dagger", "shortSword", "longSword", "shield"];
export const arms = Object.fromEntries(
  [...Object.keys(weapons).filter((id) => weapons[id].hands), "shield"].map(
    (id) => {
      if (id === "shield") return [id, shield];
      const w = weapons[id];
      return [
        id,
        {
          name: w.name,
          material: w.material,
          slot: "weapon",
          about:
            (w.hands === 1 ? "One hand" : "Two hands") +
            " · " +
            (w.ticks * 0.6).toFixed(1) +
            "s · +" +
            w.accuracy +
            " accuracy · +" +
            w.power +
            " power.",
        },
      ];
    },
  ),
);
export const wielded = (s) => weapons[s.equipment.weapon?.id ?? "fists"];

export function selectStyle(s, id) {
  const w = wielded(s);
  if (typeof id !== "string" || !Object.hasOwn(w.moves, id))
    return { error: "Unknown attack style." };
  s.style = id;
  s.preferences[w.family] = id;
  return {};
}
export function recallStyle(s) {
  const w = wielded(s);
  const id = s.preferences[w.family] ?? s.style;
  s.style = Object.hasOwn(w.moves, id) ? id : "Attack";
}

// Swaps are atomic, including any second slot displaced by a large blade.
export function equip(s, index, remove) {
  const hand = remove
    ? (arms[remove]?.slot ?? (remove === "torch" ? "offhand" : null))
    : null;
  if (remove && (!hand || s.equipment[hand]?.id !== remove))
    return "That isn’t equipped.";
  const item = remove ? null : s.bag[index];
  const key = hand ?? (item?.id === "torch" ? "offhand" : arms[item?.id]?.slot);
  if (!key) return "You can’t equip that.";
  const error = equipError(s, arms[item?.id]);
  if (error) return error;
  if (item?.id === "shield" && wielded(s).hands !== 1)
    return "Equip a one-handed weapon first.";
  if (item && key === "offhand" && wielded(s).hands === 2)
    return "The longsword takes both hands.";
  const gear = { ...s.equipment, [key]: item },
    bag = s.bag.slice();
  if (item) bag[index] = null;
  const displaced = [s.equipment[key]];
  const hands = weapons[gear.weapon?.id ?? "fists"].hands;
  if (
    gear.offhand &&
    (hands === 2 || (!hands && gear.offhand.id === "shield"))
  ) {
    displaced.push(gear.offhand);
    gear.offhand = null;
  }
  for (const old of displaced) {
    if (!old) continue;
    const slot = item && !bag[index] ? index : bag.indexOf(null);
    if (slot < 0) return "Make room in your bag first.";
    bag[slot] = old;
  }
  s.equipment = gear;
  if (key === "weapon") recallStyle(s);
  s.bag = bag;
}
