import { workClock } from "./work.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  act,
  capacity,
  count,
  createLife,
  duration,
  gear,
  items,
  merchants,
  quote,
  rank,
  readLife,
  recipes,
  requirement,
  settle,
  shoal,
  threshold,
  used,
  waters,
} from "./livelihood.mjs";
import { profile, profileKey } from "./profile.mjs";
import { replay } from "./oracle.mjs";
import { errand } from "./breakfast.mjs";
import { icon } from "./goods.mjs";

function run(s, type, id, details = {}) {
  const result = act(s, { type, id, ...details }, () => 0);
  assert.ifError(result.error);
  return result;
}
const stock = (s, id, qty = 1) => {
  s.bag[s.bag.indexOf(null)] = { id, qty };
};
function reject(s, c) {
  const before = structuredClone(s);
  assert.ok(act(s, c).error);
  assert.deepEqual(s, before);
}
function quest(s, ...choices) {
  for (const choice of choices) run(s, "breakfast", null, { choice });
}

test("content points to existing equipment, ingredients, goods and illustrated items", () => {
  for (const [id, w] of Object.entries(waters)) {
    assert.ok(
      w.gear.every((k) => items[k] && k in merchants.fish.stock),
      id,
    );
    assert.ok(merchants.fish.buys[w.catch]);
    assert.equal(w.point.length, 2);
    assert.equal(w.landing.length, 2);
  }
  for (const [id, r] of Object.entries(recipes)) {
    assert.ok(items[id].food);
    assert.ok(Object.keys(r.cost).every((k) => items[k]));
  }
  for (const m of Object.values(merchants)) {
    for (const id of Object.keys({ ...m.stock, ...m.buys }))
      assert.ok(items[id]);
  }
  for (const id of Object.keys(items))
    assert.doesNotMatch(icon(id), /undefined/);
});

test("a fresh character can afford better equipment and train both skills", () => {
  const s = createLife();
  s.tick = 82;
  assert.equal(gear(s, "shallows"), "line");
  reject(s, { type: "catch", id: "pilings" });
  for (let i = 0; i < 8; i++) run(s, "catch", "shallows");
  assert.equal(count(s, "fish"), 8);
  assert.equal(rank(s.xp.Fishing), 2);
  for (let i = 0; i < 8; i++) run(s, "cook", "grilled");
  run(s, "eat", null, { index: s.bag.findIndex((v) => v?.id === "grilled") });
  run(s, "sell", "grilled", { shop: "counter", qty: 7 });
  assert.equal(count(s, "coin"), 28);
  run(s, "buy", "rod", { shop: "fish" });
  assert.equal(duration(s, "shallows"), 6);
  assert.match(requirement(s, "pilings"), /sandworms/);
  run(s, "buy", "bait", { shop: "fish", qty: 10 });
  for (let i = 0; i < 10; i++) run(s, "catch", "pilings");
  assert.equal(s.fed, 0);
  assert.equal(count(s, "bait"), 0);
  run(s, "sell", "mullet", { shop: "fish", qty: 10 });
  run(s, "buy", "net", { shop: "fish" });
  assert.equal(duration(s, "shallows"), 5);
  reject(s, { type: "catch", id: "cove" });
  while (rank(s.xp.Fishing) < 4) {
    run(s, "catch", "shallows");
    run(s, "sell", "fish", { shop: "fish" });
  }
  run(s, "catch", "cove");
  assert.equal(count(s, "octopus"), 1);
  reject(s, { type: "cook", id: "skewer" });
  assert.equal(rank(s.xp.Cooking), 2);
  for (let level = 1; level < 50; level++)
    assert.equal(rank(threshold(level)), level);
});

test("shoals change on tick boundaries and a well-fed catch stacks with the bonus", () => {
  assert.deepEqual([0, 49, 50, 100, 150].map(shoal), [
    "shallows",
    "shallows",
    "pilings",
    "cove",
    "shallows",
  ]);
  const s = createLife();
  s.fed = 1;
  s.casts = 6;
  const cast = run(s, "catch", "shallows");
  assert.equal(cast.xp, 21);
  assert.equal(cast.caught, "fish");
  assert.equal(cast.quantity, 1);
  assert.equal(cast.pearl, true);
  assert.equal(count(s, "pearl"), 1);
  assert.equal(count(s, "fish"), 1);
  const pair = run(s, "catch", "shallows");
  assert.equal(pair.xp, 18);
  assert.equal(pair.quantity, 2);
  assert.equal(pair.pearl, false);
  assert.equal(count(s, "fish"), 3);
  assert.equal(s.fed, 0);
});
test("a full bag permits in-place cooking, defers earnings and never loses goods", () => {
  const s = createLife();
  while (used(s) < capacity - 1) stock(s, "fish");
  run(s, "catch", "shallows");
  assert.equal(used(s), capacity);
  reject(s, { type: "catch", id: "shallows" });
  reject(s, { type: "buy", id: "bait", qty: 1, shop: "fish" });
  run(s, "cook", "grilled");
  assert.equal(used(s), capacity);
  settle(s, 5);
  assert.equal(s.pending, 5);
  run(s, "eat", null, { index: s.bag.findIndex((v) => v?.id === "grilled") });
  assert.equal(s.pending, 0);
  assert.equal(count(s, "coin"), 5);
  settle(s, 5);
  assert.equal(count(s, "coin"), 5);
  reject(s, { type: "buy", shop: "fish", id: "bait", qty: 4 });
  run(s, "buy", "bait", { shop: "fish", qty: 5 });
  assert.equal(count(s, "bait"), 5);
  assert.equal(count(s, "coin"), 0);
});
test("merchant quotes vary, invalid requests cannot change state and bait stacks", () => {
  const s = createLife();
  stock(s, "coin", 10);
  for (const qty of [0, -1, 1.5, 1e8, NaN])
    reject(s, { type: "buy", shop: "fish", id: "bait", qty });
  for (const id of ["unknown", "__proto__", "constructor"]) {
    reject(s, { type: "buy", shop: "fish", id });
    reject(s, { type: "catch", id });
    reject(s, { type: "cook", id });
  }
  reject(s, { type: "buy", shop: "fish", id: "line" });
  reject(s, { type: "sell", shop: "fish", id: "line" });
  reject(s, { type: "pickup", index: "map" });
  reject(s, { type: "move", index: 0, to: -1 });
  reject(s, { type: "drop", index: 0, point: [NaN, 1] });
  run(s, "buy", "bait", { shop: "fish", qty: 2 });
  run(s, "buy", "bait", { shop: "fish", qty: 3 });
  assert.equal(used(s), 4);
  assert.equal(count(s, "bait"), 5);
  assert.ok(
    quote(s, "counter", "grilled", true) > quote(s, "fruit", "grilled", true),
  );
});
test("rearranged stacks and dropped gear persist, a replacement line is free", () => {
  let s = createLife();
  stock(s, "coin", 12);
  run(s, "move", null, { index: 0, to: 2 });
  for (const index of [0, 2, 1]) run(s, "drop", null, { index, point: [1, 2] });
  s = readLife(JSON.parse(JSON.stringify(s)));
  assert.equal(used(s), 0);
  reject(s, { type: "catch", id: "shallows" });
  run(s, "buy", "line", { shop: "fish" });
  run(s, "pickup", null, { index: 0 });
  assert.equal(count(s, "coin"), 12);
  assert.equal(s.ground[0].id, "line");
  assert.equal(s.ground.length, 2);
  assert.equal(s.ground[1].id, "torch");
});
test("each breakfast outcome awards credit once, the stool requires the spring story", () => {
  for (const [ending, path] of Object.entries({
    hired: ["hear", "hire", "feed"],
    jar: ["pool", "feed"],
    regulars: ["return", "return"],
  })) {
    const s = createLife();
    stock(s, "fish");
    assert.equal(errand(s).id, "Nikos");
    quest(s, "take");
    reject(s, { type: "breakfast", choice: "hire" });
    quest(s, ...path);
    assert.equal(s.breakfast, ending);
    assert.equal(errand(s).id, null);
    assert.equal(count(s, "grilled"), 1);
    assert.equal(count(s, "fish"), ending === "regulars" ? 1 : 0);
    assert.equal(quote(s, "fish", "fish", true), 3);
    assert.equal(readLife(s).breakfast, ending);
    reject(s, { type: "breakfast", choice: "feed", stall: true });
  }
});
test("the bowl can use the stall’s fish, even without a free slot", () => {
  const s = createLife();
  quest(s, "take", "pool");
  reject(s, { type: "breakfast", choice: "feed" });
  while (used(s) < capacity) stock(s, "mullet");
  run(s, "breakfast", null, { choice: "feed", stall: true });
  assert.equal(s.pending, 4);
  run(s, "sell", "mullet", { shop: "fish" });
  assert.equal(count(s, "coin"), 10);
  assert.equal(s.pending, 0);
});
test("migration keeps the old avatar and oracle, repeated endings never pay twice", () => {
  const db = new Map([
    ["obol.port.look.v1", '{"build":2}'],
    [
      "obol.port.oracle.v1",
      '{"stage":"sale","visited":true,"recent":["Hello"]}',
    ],
  ]);
  const storage = {
    getItem: (k) => db.get(k) ?? null,
    setItem: (k, v) => db.set(k, v),
  };
  const a = profile(storage);
  assert.deepEqual(a.look, { build: 2 });
  assert.deepEqual(a.recent, ["Hello"]);
  assert.equal(a.oracle.visited, true);
  assert.equal(count(a.life, "coin"), 5);
  run(a.life, "buy", "bait", { shop: "fish", qty: 3 });
  a.oracle = replay(a.oracle);
  quest(a.life, "take");
  assert.ok(a.save());
  assert.ok(db.has(profileKey));
  const b = profile(storage);
  assert.equal(b.oracle.stage, "offer");
  assert.equal(b.life.breakfast, "errand");
  settle(b.life, 5);
  assert.equal(count(b.life, "coin"), 2);
  assert.equal(count(b.life, "bait"), 3);
});
test("storage failures leave a playable session", () => {
  const deny = () => {
    throw new Error("blocked");
  };
  const a = profile({ getItem: deny, setItem: deny });
  assert.equal(a.saved, false);
  run(a.life, "catch", "shallows");
  assert.equal(a.save(), false);
  assert.ok(count(a.life, "fish"));
});

test("settle only confirmed work and interpolate the bar between beats", () => {
  const s = createLife(),
    clock = workClock(s, () => 0);
  clock.advance(7);
  clock.start({ spot: "shallows" }, 8);
  assert.equal(clock.advance(11).length, 0);
  assert.equal(clock.progress(11.5), 0.5);
  clock.cancel();
  assert.equal(clock.advance(19).length, 0);
  assert.equal(s.casts, 0);
  clock.start({ spot: "shallows" });
  assert.equal(clock.advance(25).length, 0);
  assert.equal(clock.advance(26).length, 1);
  assert.equal(clock.advance(26).length, 0);
  assert.equal(s.casts, 1);
  clock.cancel();
  clock.start({ dish: "grilled", once: true });
  assert.equal(clock.advance(60).length, 1);
  assert.equal(count(s, "grilled"), 1);
  assert.equal(count(s, "fish"), 1);
  assert.equal(clock.job, null);
});
test("irregular updates and single ticks give identical results through a change of shoal", () => {
  const a = createLife(),
    b = createLife();
  const x = workClock(a, () => 0),
    y = workClock(b, () => 0);
  for (const c of [x, y]) c.start({ spot: "shallows" });
  const heard = [];
  for (let i = 1; i <= 155; i++) heard.push(...x.advance(i));
  assert.deepEqual([...y.advance(11), ...y.advance(155)], heard);
  assert.deepEqual(a, b);
  assert.equal(x.job, null);
  assert.equal(used(b), capacity);
});
test("discarding equipment before the catch cannot earn XP", () => {
  const s = createLife(),
    clock = workClock(s, () => 0);
  clock.start({ spot: "shallows" });
  clock.advance(6);
  run(s, "drop", null, { index: 0, point: [0, 0] });
  assert.ok(clock.advance(7)[0].error);
  assert.equal(s.xp.Fishing, 0);
  assert.equal(clock.job, null);
});

test("a legacy save receives one torch, with no item loss even at capacity", () => {
  const old = createLife();
  delete old.equipment;
  old.bag[1] = null;
  let s = readLife(structuredClone(old));
  assert.equal(count(s, "torch"), 1);
  reject(s, { type: "equip", index: 0 });
  run(s, "equip", null, { index: 1 });
  s = readLife(s);
  assert.equal(count(s, "torch"), 0);
  assert.equal(s.equipment.offhand.id, "torch");
  run(s, "unequip", "torch");
  reject(s, { type: "unequip", id: "torch" });
  assert.equal(count(readLife(s), "torch"), 1);
  while (used(old) < capacity) stock(old, "fish");
  s = readLife(old);
  assert.deepEqual(s.bag, old.bag);
  assert.equal(s.equipment.offhand.id, "torch");
  reject(s, { type: "unequip", id: "torch" });
  run(s, "drop", null, { index: 2, point: [1, 0] });
  run(s, "unequip", "torch");
  assert.equal(s.bag[2].id, "torch");
});

test("paint references are local to each slot, even for duplicate items", () => {
  const ids = new Set();
  for (const id of [
    ...Object.keys(items),
    "Cooking",
    "Fishing",
    "gear",
    "sandals",
    "bag",
    "skills",
    "places",
    "journalOpen",
    "info",
  ]) {
    for (const qty of [1, 2, 12, 100]) {
      const svg = icon(id, qty);
      const fills = new Set(
        Array.from(svg.matchAll(/ id="([^"]+)"/g), (m) => m[1]),
      );
      assert.doesNotMatch(svg, /undefined|NaN|@/);
      for (const match of svg.matchAll(/url\(#([^)]+)\)/g))
        assert.ok(fills.has(match[1]), id);
      for (const fill of fills) {
        assert.ok(!ids.has(fill), fill);
        ids.add(fill);
      }
    }
  }
});
