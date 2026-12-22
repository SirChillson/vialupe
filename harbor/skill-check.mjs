// Content uses whole percentages. Equipment and station bonuses add percentage
// points, so the value displayed on inspection is exactly the one rolled.
export function skillCheck(rule, level, ...modifiers) {
  const unlocked = level >= rule.level;
  const progress = Math.min(
    1,
    Math.max(0, (level - rule.level) / (rule.mastery - rule.level)),
  );
  let chance = Math.round(rule.base + (100 - rule.base) * progress);
  let ticks = rule.ticks;
  for (const mod of modifiers) {
    chance += mod?.points ?? 0;
    ticks += mod?.ticks ?? 0;
  }
  return {
    unlocked,
    chance: unlocked ? Math.max(0, Math.min(100, chance)) : 0,
    ticks: Math.max(1, ticks),
  };
}

export const succeeds = (check, sample) => sample < check.chance / 100;
