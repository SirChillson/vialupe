// Run with node harbor/balance.mjs. Exercise the work clock, including missed
// attempts, level-ups and shoals. This is a rate estimate, not a play timer.
// Gear and inputs are supplied. Excludes earning them and time away from play.
import { act, createLife, rank, recipes, threshold } from "./livelihood.mjs";
import { workClock } from "./work.mjs";
import { BEAT } from "./travel.mjs";
import { stats, chance, encounter, spacing } from "./combat.mjs";

function sample(type, seed) {
  const s = createLife(),
    rng = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
  const clock = workClock(s, rng);
  const skill = type === "catch" ? "Fishing" : "Cooking";
  const elapsed = [];
  let t = 0;
  s.tick = Math.floor(150 * rng());
  while (elapsed.length < 2) {
    const level = rank(s.xp[skill]);
    const id =
      type === "catch"
        ? level < 2
          ? "shallows"
          : level < 4
            ? "pilings"
            : "cove"
        : level < 2
          ? "grilled"
          : level < 4
            ? "roast"
            : "skewer";
    // Carry six essentials. Reserve twenty-two slots for catch or raw food.
    s.bag.fill(null);
    ["line", "rod", "net", "bait", "coin", "torch"].forEach((key, i) => {
      if ((i === 1 && level < 2) || (i === 2 && level < 4)) key = "torch";
      s.bag[i] = { id: key, qty: key === "bait" ? 100 : 1 };
    });
    if (type === "cook") {
      const raw = Object.keys(recipes[id].cost)[0];
      if (recipes[id].cost.thyme) s.bag[5] = { id: "thyme", qty: 22 };
      for (let i = 6; i < 28; i++) s.bag[i] = { id: raw, qty: 1 };
    }
    const { error } = clock.start({ type, id });
    if (error) throw Error(error);
    while (clock.job) {
      clock.advance(++t);
      if (s.xp[skill] >= threshold(elapsed.length ? 20 : 10)) {
        elapsed.push((t * BEAT) / 3_600_000);
        if (elapsed.length === 2) return elapsed;
      }
    }
    // Allow 30 seconds to return, unload, resupply and restart.
    clock.advance((t += 50));
  }
}

function medians(runs) {
  return [0, 1].map((i) => {
    const v = runs.map((row) => row[i]).sort((a, b) => a - b);
    const middle = v.length / 2;
    return ((v[Math.floor(middle)] + v[Math.ceil(middle) - 1]) / 2).toFixed(2);
  });
}
for (const type of ["catch", "cook"]) {
  const runs = Array.from({ length: 30 }, (_, i) => sample(type, i + 1));
  console.log(type, "median hours to 10 and 20", ...medians(runs));
}
for (const level of [1, 4, 10, 18, 45, 92, 99]) {
  const s = createLife();
  s.xp.Attack = s.xp.Strength = threshold(level);
  const dps = ["dagger", "shortSword", "longSword"].map((id) => {
    s.equipment.weapon = { id };
    const v = stats(s);
    return (
      (chance(v.attack, 8 * 64) * (v.max + 1)) /
      2 /
      ((v.ticks * BEAT) / 1000)
    ).toFixed(2);
  });
  console.log(
    level,
    threshold(level),
    "XP, sustained DPS against 8 guard",
    ...dps,
  );
}

// Baseline for new tiers. Rotate through the pasture with a wooden short sword.
// Allow four ticks to loot and approach, and a minute per bag of 24 meals.

function pasture(seed, style) {
  const s = createLife();
  s.equipment = {
    weapon: { id: "shortSword", qty: 1 },
    offhand: { id: "shield", qty: 1 },
  };
  s.style = style;
  const fight = encounter(
    s,
    { clear: () => true },
    () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32,
  );
  let t = 0,
    p = [0, 0],
    meals = 24,
    delay = 0;
  const times = [];
  while (times.length < 2 && t < 500000) {
    if (!fight.active && t >= delay) {
      if (meals === 0) {
        meals = 24;
        delay = t + 100;
      } else {
        const m = fight.herd.find((m) => m.type === "boar" && !m.dead);
        if (m) {
          p = [m.point[0] + spacing(s, m.spec), m.point[1]];
          fight.engage(m.id, p);
        }
      }
    }
    if (s.hp <= 4 && meals && fight.canEat) {
      s.bag[0] = { id: "chop", qty: 1 };
      act(s, { type: "eat", index: 0 });
      fight.eat();
      meals--;
    }
    const events = fight.step(++t, p);
    if (events.some((e) => e.type === "slain")) delay = t + 4;
    const progress =
      style === "Balanced"
        ? Math.min(s.xp.Attack, s.xp.Strength, s.xp.Defense)
        : s.xp.Attack;
    if (progress >= threshold(times.length ? 20 : 10))
      times.push((t * BEAT) / 3600000);
  }
  if (times.length !== 2) throw Error("Pasture sample did not reach level 20");
  return times;
}
for (const style of ["Attack", "Balanced"]) {
  const runs = Array.from({ length: 10 }, (_, i) => pasture(i + 1, style));
  console.log(style, "median elapsed hours to 10 and 20", ...medians(runs));
}
