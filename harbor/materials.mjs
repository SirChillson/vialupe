import { rank } from "./progression.mjs";

// Stable keys, independent of which families actually exist in each material.
// Zero means no requirement. A tool can use its own profession as the skill.
export const materials = {
  wood: { name: "Wood", level: 0 },
  bone: { name: "Bone", level: 4 },
  copper: { name: "Copper", level: 8 },
  iron: { name: "Iron", level: 12 },
  bronze: { name: "Bronze", level: 18 },
  steel: { name: "Steel", level: 25 },
  electrum: { name: "Electrum", level: 30 },
  pigIron: { name: "Pig Iron", level: 36 },
  orichalcum: { name: "Orichalcum", level: 45 },
  cobalt: { name: "Cobalt", level: 55 },
  pearlescent: { name: "Pearlescent", level: 62 },
  obsidian: { name: "Obsidian", level: 76 },
  crystal: { name: "Crystal", level: 88 },
};
export function requirementFor(item) {
  const skill = item.skill ?? (item.slot === "weapon" ? "Attack" : "Defense");
  const level = item.level ?? materials[item.material].level;
  return { skill, level };
}
export function equipError(s, item) {
  if (!item?.material) return;
  const { skill, level } = requirementFor(item);
  if (!Object.hasOwn(s.xp, skill) || rank(s.xp[skill]) < level)
    return "Requires " + skill + " level " + level + ".";
}
