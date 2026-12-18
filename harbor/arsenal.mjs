// Persistent IDs are independent of the material and display names.
export const styles = {
  Attack: { name: "Accurate", move: "Thrust", bonus: 3 },
  Strength: { name: "Aggressive", bonus: 3 },
  Defense: { name: "Defensive", bonus: 3 },
};
export const weapons = {
  fists: {
    name: "Unarmed",
    hands: 0,
    ticks: 4,
    accuracy: 0,
    power: 0,
    reach: 1.34,
  },
  dagger: {
    name: "Wooden dagger",
    hands: 1,
    ticks: 3,
    accuracy: 10,
    power: 1,
    reach: 1.49,
    length: 0.335,
  },
  shortSword: {
    name: "Wooden short sword",
    hands: 1,
    ticks: 4,
    accuracy: 18,
    power: 2,
    reach: 1.63,
    length: 0.63,
  },
  longSword: {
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
  slot: "offhand",
  defense: 24,
  about: "Strapped willow planks. Requires a one-handed weapon. +24 guard.",
};
export const kit = ["dagger", "shortSword", "longSword", "shield"];
export const arms = Object.fromEntries(
  kit.map((id) => {
    if (id === "shield") return [id, shield];
    const w = weapons[id];
    return [
      id,
      {
        name: w.name,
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
  }),
);
export const wielded = (s) => weapons[s.equipment.weapon?.id ?? "fists"];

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
  s.bag = bag;
}
