import { test } from "node:test";
import assert from "node:assert/strict";
import {
  act,
  count,
  createLife,
  readLife,
  recipes,
  threshold,
  waters,
  workPlan,
} from "./livelihood.mjs";
import { skillCheck, succeeds } from "./skill-check.mjs";
import { workClock } from "./work.mjs";

function stock(s, id, qty = 1) {
  s.bag[s.bag.indexOf(null)] = { id, qty };
}
function sequence(...values) {
  return () => {
    assert.ok(values.length, "extra skill check");
    return values.shift();
  };
}

test("each rule improves from unlock to mastery, with strict roll boundaries", () => {
  for (const rule of [...Object.values(waters), ...Object.values(recipes)]) {
    assert.ok(rule.base > 0 && rule.base < 100 && rule.mastery > rule.level);
    assert.equal(skillCheck(rule, rule.level - 1, { points: 100 }).chance, 0);
    assert.equal(skillCheck(rule, rule.level).chance, rule.base);
    let last = 0;
    for (let level = rule.level; level <= rule.mastery; level++) {
      const check = skillCheck(rule, level);
      assert.ok(check.chance > last);
      assert.equal(succeeds(check, check.chance / 100), false);
      assert.equal(succeeds(check, check.chance / 100 - 0.000001), true);
      last = check.chance;
    }
    assert.equal(last, 100);
    assert.equal(skillCheck(rule, 999).chance, 100);
  }
});

test("tools and stations can modify points and ticks together, without skipping unlocks", () => {
  const rule = { level: 3, base: 40, mastery: 9, ticks: 6 };
  const tool = { points: 5, ticks: -1 },
    station = { points: 10, ticks: -2 };
  assert.deepEqual(skillCheck(rule, 4, tool, station), {
    unlocked: true,
    chance: 65,
    ticks: 3,
  });
  assert.equal(skillCheck(rule, 2, tool, station).unlocked, false);
  assert.deepEqual(skillCheck(rule, 8, tool, station, { ticks: -9 }), {
    unlocked: true,
    chance: 100,
    ticks: 1,
  });
  const s = createLife();
  for (const [id, chance, ticks] of [
    ["line", 70, 7],
    ["rod", 74, 6],
    ["net", 78, 5],
  ]) {
    if (id !== "line") stock(s, id);
    const plan = workPlan(s, "catch", "shallows");
    assert.equal(plan.tool, id);
    assert.equal(plan.ticks, ticks);
    assert.equal(plan.chance, chance);
  }
  s.xp.Fishing = threshold(4);
  assert.equal(workPlan(s, "catch", "shallows").chance, 100);
  assert.equal(workPlan(s, "catch", "cove").chance, 30);
  assert.equal(
    act(s, { type: "catch", id: "cove", chance: 100, success: true }, () => 0.3)
      .failed,
    true,
  );
  assert.equal(
    act(s, { type: "catch", id: "shallows" }, () => 0.99999).caught,
    "fish",
  );
});

test("misses reel in empty, preserve meal and pearl progress, and automatically retry", () => {
  const s = createLife();
  s.fed = 2;
  s.casts = 6;
  const clock = workClock(s, sequence(0.7, 0.69));
  clock.start({ type: "catch", id: "shallows" });
  assert.deepEqual(clock.advance(5), []);
  assert.equal(clock.job.hooked, false);
  const [miss] = clock.advance(7);
  assert.equal(miss.failed, true);
  assert.equal(miss.finished, false);
  assert.equal(count(s, "fish"), 0);
  assert.equal(count(s, "pearl"), 0);
  assert.deepEqual([s.casts, s.fed, s.xp.Fishing], [6, 2, 0]);
  clock.advance(13);
  assert.equal(clock.job.hooked, true);
  assert.equal(count(s, "fish"), 0);
  const [hit] = clock.advance(14);
  assert.equal(hit.pearl, true);
  assert.equal(count(s, "fish"), 1);
  assert.equal(count(s, "pearl"), 1);
  assert.deepEqual([s.casts, s.fed, s.xp.Fishing], [7, 1, 21]);
});

test("a cancelled cast cannot reroll bait, and the last missed worm stops auto fishing", () => {
  const s = createLife();
  stock(s, "rod");
  stock(s, "bait");
  s.xp.Fishing = threshold(2);
  const clock = workClock(s, sequence(0.9));
  clock.start({ type: "catch", id: "pilings" });
  clock.advance(6);
  clock.cancel();
  assert.equal(count(s, "bait"), 1);
  clock.start({ type: "catch", id: "pilings" });
  const [miss] = clock.advance(35);
  assert.equal(miss.failed, true);
  assert.match(miss.reason, /sandworms/);
  assert.equal(clock.job, null);
  assert.equal(count(s, "bait"), 0);
  assert.equal(count(s, "mullet"), 0);
  assert.equal(s.xp.Fishing, threshold(2));
});

test("cook all pays each ingredient once and stacks the same ash across different recipes", () => {
  const s = createLife();
  s.xp.Cooking = threshold(2);
  stock(s, "thyme", 2);
  stock(s, "mullet");
  stock(s, "mullet");
  stock(s, "pork");
  const clock = workClock(s, sequence(0.65, 0.64, 0.99));
  clock.start({ type: "cook", id: "roast" });
  const [burn, meal] = clock.advance(10);
  assert.equal(burn.residue, "ash");
  assert.equal(burn.finished, false);
  assert.equal(meal.cooked, "roast");
  assert.equal(meal.finished, true);
  assert.equal(count(s, "thyme") + count(s, "mullet"), 0);
  assert.equal(count(s, "roast"), 1);
  clock.start({ type: "cook", id: "chop", once: true });
  clock.advance(15);
  assert.equal(count(s, "pork"), 0);
  assert.equal(s.xp.Cooking, threshold(2) + recipes.roast.xp);
  const saved = readLife(structuredClone(s));
  const index = saved.bag.findIndex((v) => v?.id === "ash");
  assert.equal(saved.bag[index].qty, 2);
  assert.ok(act(saved, { type: "eat", index }).error);
  act(saved, { type: "drop", index, point: [0, 0] });
  assert.equal(saved.ground[0].qty, 2);
  act(saved, { type: "pickup", index: 0 });
  assert.equal(count(saved, "ash"), 2);
});

test("failed cook one stops, full bags can burn, and invalid attempts spend nothing", () => {
  const s = createLife();
  while (s.bag.includes(null)) stock(s, "fish");
  const clock = workClock(s, sequence(0.99));
  assert.ok(clock.start({ type: "cook", id: "skewer" }).error);
  assert.ok(clock.start({ type: "catch", id: "shallows" }).error);
  clock.start({ type: "cook", id: "grilled", once: true });
  clock.advance(3);
  clock.cancel();
  assert.equal(count(s, "fish"), 26);
  clock.start({ type: "cook", id: "grilled", once: true });
  assert.equal(clock.advance(18).length, 1);
  assert.equal(clock.job, null);
  assert.equal(count(s, "fish"), 25);
  assert.equal(count(s, "ash"), 1);
  assert.equal(s.xp.Cooking, 0);
});

test("batch checks follow level ups identically across fast and irregular frames", () => {
  function session(times) {
    const s = createLife();
    s.xp.Cooking = threshold(2) - 8;
    for (let i = 0; i < 3; i++) stock(s, "fish");
    const clock = workClock(s, sequence(0.84, 0.79, 0.84));
    clock.start({ type: "cook", id: "grilled" });
    const events = times.flatMap((t) => clock.advance(t));
    assert.equal(events[0].failed, true);
    assert.equal(events[1].up, true);
    assert.equal(events[2].cooked, "grilled");
    return { events, s };
  }
  assert.deepEqual(session([12]), session([1, 4, 4, 5, 9, 11, 12]));
});

test("a station must be registered for the activity before a batch can spend ingredients", () => {
  const s = createLife();
  stock(s, "fish");
  const clock = workClock(s, sequence(0.81));
  const command = { type: "cook", id: "grilled", once: true };
  for (const station of ["unknown", "constructor", { points: 100 }]) {
    assert.ok(clock.start({ ...command, station }).error);
    assert.ok(act(s, { ...command, station }, sequence()).error);
  }
  assert.equal(count(s, "fish"), 1);
  assert.equal(
    clock.start({ ...command, station: "hearth", points: 100 }).error,
    undefined,
  );
  assert.equal(clock.advance(4)[0].residue, "ash");
});
