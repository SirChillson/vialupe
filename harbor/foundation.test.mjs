import test from "node:test";
import assert from "node:assert/strict";
import {
  act,
  createLife,
  readLife,
  rank,
  threshold,
  count,
  gainXP,
  items,
} from "./livelihood.mjs";
import { stats, train, encounter, chance } from "./combat.mjs";
import { materials, equipError, requirementFor } from "./materials.mjs";
import { cap, maxXP } from "./progression.mjs";

const command = (s, c) => assert.ifError(act(s, c).error);
const equip = (s, id) =>
  command(s, { type: "equip", index: s.bag.findIndex((v) => v?.id === id) });
const bank = (s, op, id, qty, tab) =>
  command(s, { type: "bank", op, id, qty, tab });
function rejected(s, c) {
  const before = structuredClone(s);
  assert.ok(act(s, c).error);
  assert.deepEqual(s, before);
}

test("each level costs more, 92 is halfway and 99 caps awards", () => {
  let previous = 0;
  assert.equal(threshold(1), 0);
  for (let n = 2; n <= cap; n++) {
    const cost = threshold(n) - threshold(n - 1);
    assert.ok(cost > previous, "level " + n);
    previous = cost;
    assert.equal(rank(threshold(n) - 1), n - 1);
    assert.equal(rank(threshold(n)), n);
  }
  assert.equal(threshold(92) * 2, threshold(99));
  const s = createLife();
  s.xp.Fishing = maxXP - 1;
  assert.equal(gainXP(s, "Fishing", 12).xp, 1);
  assert.equal(gainXP(s, "Fishing", 12).xp, 0);
  assert.equal(s.xp.Fishing, maxXP);
});
test("legacy TEST characters keep progress once, including HP and errands", () => {
  const s = createLife();
  delete s.curveVersion;
  s.xp.Fishing = 2592 + 304;
  s.xp.Vitality = 32 * 6 * 6;
  s.xp.Cooking = 32 * 98 * 98;
  s.hp = 14;
  s.breakfast = "watch";
  const next = readLife(s);
  assert.equal(
    next.xp.Fishing,
    Math.floor((threshold(10) + threshold(11)) / 2),
  );
  assert.equal(next.xp.Cooking, maxXP);
  assert.equal(rank(next.xp.Vitality), 7);
  assert.equal(next.hp, 14);
  assert.equal(next.breakfast, "watch");
  assert.deepEqual(next.bag, s.bag);
  assert.deepEqual(readLife(next), next);
});
test("material gates distinguish melee, armor and gathering tools", () => {
  const s = createLife();
  assert.equal(materials.orichalcum.level, 45);
  assert.deepEqual(
    Object.values(materials).map((m) => m.level),
    [0, 4, 8, 12, 18, 25, 30, 36, 45, 55, 62, 76, 88],
  );
  for (const id of ["dagger", "shortSword", "longSword", "shield"])
    assert.equal(requirementFor(items[id]).level, 0);
  for (const [material, { level }] of Object.entries(materials)) {
    for (const [slot, skill] of [
      ["weapon", "Attack"],
      ["head", "Defense"],
      ["tool", "Fishing"],
    ]) {
      const item = { slot, material, ...(slot === "tool" ? { skill } : {}) };
      assert.deepEqual(requirementFor(item), { skill, level });
      s.xp[skill] = threshold(level - 1);
      if (level > 1) assert.ok(equipError(s, item));
      s.xp[skill] = threshold(level);
      assert.ifError(equipError(s, item));
    }
  }
});
test("weapon families recall stances and Balanced conserves fractional XP across saves", () => {
  let s = createLife();
  command(s, { type: "kit" });
  equip(s, "shortSword");
  command(s, { type: "stance", id: "Balanced" });
  equip(s, "longSword");
  command(s, { type: "stance", id: "Defense" });
  s = readLife(s);
  equip(s, "shortSword");
  assert.equal(s.style, "Balanced");
  for (let i = 0; i < 3; i++) {
    train(s, s.style, 1);
    s = readLife(s);
  }
  for (const id of ["Attack", "Strength", "Defense", "Vitality"])
    assert.equal(s.xp[id], 4);
  equip(s, "longSword");
  assert.equal(s.style, "Defense");
  rejected(s, { type: "stance", id: ["Attack"] });
});
test("a swing retains its damage type and training choice through impact", () => {
  const s = createLife();
  assert.equal(stats(s).type, "crush");
  command(s, { type: "kit" });
  equip(s, "shortSword");
  equip(s, "shield");
  assert.ok(stats(s).defenses.slash > stats(s).defenses.crush);
  command(s, { type: "stance", id: "Strength" });
  const fight = encounter(s, { clear: () => true }, () => 0);
  const m = fight.herd[0],
    p = [m.point[0] + 1.1, m.point[1]];
  assert.ok(fight.engage(m.id, p));
  assert.ok(fight.step(1, p).some((e) => e.type === "swing"));
  command(s, { type: "stance", id: "Attack" });
  assert.equal(stats(s).type, "stab");
  const strike = fight.step(2, p).find((e) => e.type === "strike");
  assert.equal(strike.contact, "slash");
  assert.equal(s.xp.Strength, 4);
  assert.equal(s.xp.Attack, 0);
});
test("Strength scaling preserves the wood weapon tradeoff against neutral guard", () => {
  const s = createLife();
  for (const level of [18, 55, 99]) {
    s.xp.Attack = s.xp.Strength = threshold(level);
    const damage = ["dagger", "shortSword", "longSword"].map((id) => {
      s.equipment.weapon = { id, qty: 1 };
      const v = stats(s);
      return (chance(v.attack, 8 * 64) * (v.max + 1)) / 2 / v.ticks;
    });
    assert.ok(Math.max(...damage) < 1.15 * Math.min(...damage));
  }
});
test("banking worn equipment and a full bag preserves stock, tabs, placeholders and style", () => {
  let s = createLife();
  command(s, { type: "kit" });
  equip(s, "shortSword");
  equip(s, "shield");
  command(s, { type: "stance", id: "Defense" });
  s.bag = s.bag.map((v) => v ?? { id: "fish", qty: 1 });
  const fish = count(s, "fish");
  bank(s, "bag");
  bank(s, "worn");
  assert.equal(s.equipment.weapon, null);
  assert.equal(s.bank.shield.qty, 1);
  assert.equal(s.bank.fish.qty, fish);
  rejected(s, { type: "buy", shop: "fish", id: "line" });
  bank(s, "move", "shortSword", undefined, 2);
  bank(s, "pin", "shortSword");
  bank(s, "withdraw", "shortSword", 1);
  s = readLife(s);
  assert.deepEqual(s.bank.shortSword, { qty: 0, tab: 2, pinned: true });
  equip(s, "shortSword");
  assert.equal(s.style, "Defense");
  bank(s, "pin", "shortSword");
  assert.ok(!s.bank.shortSword);
  bank(s, "withdraw", "fish", fish);
  assert.equal(count(s, "fish"), fish);
  assert.ok(!s.bank.fish);
  bank(s, "deposit", "fish", 5, 3);
  assert.equal(s.bank.fish.tab, 3);
  assert.deepEqual(readLife(s), s);
});
test("full bags accept existing stacks, failed transfers leave both sides intact", () => {
  const s = createLife();
  s.bag.fill({ id: "fish", qty: 1 });
  s.bag[0] = { id: "coin", qty: 1 };
  bank(s, "deposit", "fish", 2);
  bank(s, "deposit", "coin", 1);
  s.bag.fill({ id: "fish", qty: 1 });
  s.bag[0] = { id: "coin", qty: 1 };
  bank(s, "withdraw", "coin", 1);
  assert.equal(count(s, "coin"), 2);
  for (const c of [
    { op: "withdraw", qty: 1 },
    { op: "withdraw", qty: 0 },
    { op: "withdraw", qty: 3 },
    { op: "move", tab: -1 },
    { op: "pin", id: "__proto__" },
    { op: "deposit", qty: 2.5 },
  ])
    rejected(s, { type: "bank", id: "fish", ...c });
  s.bank.coin = { qty: 100_000_000, tab: 0, pinned: false };
  rejected(s, { type: "bank", op: "bag" });
  rejected(s, { type: "bank", op: "withdraw", id: "coin", qty: 100_000_000 });
});
