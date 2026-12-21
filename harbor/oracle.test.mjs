import test from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  replay,
  restore,
  resolve,
  scenes,
  passage,
  objective,
  endings,
  opening,
  hint,
  cords,
} from "./oracle.mjs";
import { moods } from "./characters/expression.mjs";
import { phrasing } from "./performance.mjs";
test("every dialogue and silent reaction has an authored facial pose", () => {
  for (const { lines, choices } of Object.values(scenes)) {
    for (const { mood } of [...lines, ...choices]) {
      if (mood) assert.ok(Object.hasOwn(moods, mood), mood);
    }
  }
});
const valid = { balance: 10, pledge: "skiff" };
test("a witness must verify both terms before payment", () => {
  const s = restore({ stage: "lease" });
  for (const wrong of [
    undefined,
    {},
    { ...valid, balance: 20 },
    { ...valid, pledge: "Petrel" },
  ])
    assert.equal(resolve(s, "witness", wrong), s);
  assert.equal(resolve(s, "witness", valid).stage, "signed");
});
test("replays rotate mixed starts, each requiring exactly three different pulls", () => {
  let s = fresh();
  const seen = new Set();
  for (let round = 0; round < 4; round++) {
    const start = resolve(restore(s), "accept");
    assert.ok(start.bells > 0 && start.bells < 15);
    seen.add(start.bells);
    for (const a of cords)
      for (const b of [0, ...cords]) assert.notEqual(start.bells ^ a ^ b, 0);
    const moves = hint(start.bells);
    assert.equal(new Set(moves).size, 3);
    const solved = moves.reduce(resolve, start);
    assert.equal(solved.stage, "ready");
    s = replay(restore(resolve(solved, "sell")));
  }
  assert.equal(seen.size, 4);
  assert.deepEqual(s, fresh());
});
test("legacy saves only change the old opening before a player touches a cord", () => {
  const old = { stage: "bells", bells: 15, pulls: 0 };
  assert.equal(restore(old).bells, fresh().bells);
  assert.equal(restore({ ...old, pulls: 2 }).bells, 15);
});
test("every bell arrangement has a shortest hint and survives an interrupted visit", () => {
  for (let bells = 1; bells < 16; bells++) {
    let s = restore({ stage: "bells", bells, pulls: 1 });
    const moves = hint(bells);
    assert.ok(moves.length > 0 && moves.length <= 4);
    for (const i of moves) {
      const before = s;
      s = resolve(s, i);
      assert.equal(s.bells, before.bells ^ cords[i]);
      assert.equal(hint(s.bells)?.length ?? 0, hint(before.bells).length - 1);
      s = restore(JSON.parse(JSON.stringify(s)));
    }
    assert.equal(s.stage, "ready");
    assert.equal(resolve(s, 0), s);
  }
});
test("a decline or an interruption cannot select the oracle's answer", () => {
  for (const stage of ["offer", "bells", "ready", "figs", "public", "lease"]) {
    const s = restore({ stage });
    assert.equal(resolve(s, "close"), s);
    assert.equal(resolve(s, "finish"), s);
    if (stage !== "ready") assert.equal(resolve(s, "sell"), s);
    if (stage !== "lease") assert.equal(resolve(s, "witness"), s);
    assert.equal(resolve(s, "toString"), s);
  }
  assert.deepEqual(restore({ stage: "broken" }), fresh());
  assert.equal(restore({ stage: "bells", bells: 64 }).bells, fresh().bells);
});
test("all authored paths converge on a valid stop, action or unique ending", () => {
  const visits = new Set(),
    found = new Set();
  function walk(key, s, depth) {
    assert.ok(depth < 32);
    visits.add(key);
    const node = scenes[key];
    assert.ok(node?.lines.length, key);
    assert.ok(node.choices.length, key);
    for (const choice of node.choices) {
      const after = choice.event ? resolve(s, choice.event, valid) : s;
      if (choice.event) assert.notEqual(after, s, key + " " + choice.event);
      if (choice.to) {
        walk(choice.to, after, depth + 1);
        continue;
      }
      if (key === "walk") {
        assert.equal(after.stage, "offer");
        continue;
      }
      if (after.visited) {
        found.add(after.stage);
        continue;
      }
      if (after.stage === "bells") {
        const ready = hint(after.bells).reduce(resolve, after);
        assert.equal(ready.stage, "ready");
        walk("answer", ready, depth + 1);
      } else {
        const entry = opening(after, objective(after)[0]);
        assert.ok(entry);
        walk(entry, restore(after), depth + 1);
      }
    }
  }
  walk("offer", fresh(), 0);
  assert.deepEqual(found, new Set(Object.keys(endings)));
  assert.deepEqual(
    [...Object.keys(scenes)].filter((k) => !visits.has(k)).sort(),
    ["question", "waiting"],
  );
});
test("fees derive from a single committed outcome and never from animation or dialogue replay", () => {
  const ready = restore({ stage: "ready" });
  for (const [path, fee] of [
    [["sell"], 5],
    [["expose", "tell"], 0],
    [["expose", "private"], 0],
    [["listen", "follow", "witness"], 2],
    [["listen", "decline"], 0],
    [["listen", "follow", "decline"], 0],
  ]) {
    const s = path.reduce((s, a) => resolve(s, a, valid), ready);
    assert.equal(endings[s.stage].fee, fee);
    const done = resolve(s, "finish");
    assert.equal(done.visited, true);
    for (const action of [...path, "finish", "accept", "witness", "sell", 0])
      assert.equal(resolve(done, action), done);
    assert.deepEqual(restore({ ...done, fee: 9999 }), done);
  }
});
test("silent lines and pauses close the mouth. A shout is wider than a whisper", () => {
  const quiet = phrasing("HOW MUCH?", "quiet"),
    shout = phrasing("HOW MUCH?", "shout");
  assert.equal(phrasing("")(0.2)[0], 0);
  assert.ok(shout(0.2)[0] > quiet(0.2)[0]);
  assert.equal(shout(4)[0], 0);
  assert.equal(phrasing("I. I.")(0.31)[0], 0);
});

test("both brothers remember the outcome on later visits", () => {
  for (const stage of Object.keys(endings)) {
    const s = restore({ stage, visited: true });
    for (const id of ["Bion", "Nikos"]) {
      const node = passage(s, opening(s, id));
      assert.equal(node.lines[0].who, id);
      assert.ok(node.lines[0].text);
      assert.ok(node.choices.every((c) => !c.event));
    }
  }
});
