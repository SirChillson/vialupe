import test from "node:test";
import assert from "node:assert/strict";
import { createTravel, BEAT, RUN, WALK, pier } from "./travel.mjs";
import { pathfinder, shortestTurn } from "./navigation.mjs";
import { chartPoint } from "./chart.mjs";
import { residents, fixtures } from "./stories.mjs";

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
const nav = pathfinder([
  [1, 0, 1.5],
  [5, 0, 0.42],
]);
const talk = { type: "act", id: "seller", verb: "talk" };
const run = { type: "pace", running: true };
const walk = (...point) => ({ type: "walk", point });
function setup(origin = [-2, 0]) {
  const targets = new Map([["seller", { point: [5, 0], verbs: ["talk"] }]]);
  return createTravel(nav, targets, origin);
}

test("predict immediately but only commit at 600 ms boundaries", () => {
  const s = setup();
  s.send(walk(-2, 5));
  s.advance(75);
  assert.ok(s.view.point[1] > 0);
  assert.deepEqual(s.snapshot.point, [-2, 0]);
  s.advance(525);
  assert.deepEqual(s.snapshot.point, s.view.point);
  assert.equal(s.snapshot.at, BEAT);
  near(s.view.speed, WALK);
  s.advance(1205);
  assert.equal(s.snapshot.at, BEAT * 3);
  assert.equal(s.view.at, 1805);
});
test("interruptions between commits replace a pending arrival, even after stopping", () => {
  const s = setup([4, 0]);
  s.send(talk);
  s.advance(599);
  assert.ok(!s.view.route);
  s.send(walk(4, 5));
  assert.deepEqual(s.advance(3600), []);
  assert.deepEqual(s.view.point, [4, 5]);
  assert.equal(s.view.focus, null);
});
test("route around the fountain, turn to speak and emit exactly once across frame rates", () => {
  function play(frames) {
    const s = setup();
    assert.ok(s.send(talk));
    let i = 0;
    const events = [];
    function until(t) {
      while (s.view.at < t) {
        const before = s.view.metres;
        events.push(
          ...s.advance(Math.min(frames[i++ % frames.length], t - s.view.at)),
        );
        assert.ok(nav.free(...s.view.point));
        assert.ok(s.view.metres >= before - 1e-8);
      }
    }
    until(327);
    s.send(run);
    until(620);
    near(s.view.speed, RUN);
    until(6000);
    assert.equal(events.length, 1);
    assert.equal(events[0].verb, "talk");
    const [x, z] = s.view.point;
    near(Math.hypot(5 - x, z), 0.94);
    near(shortestTurn(s.view.heading, Math.atan2(5 - x, -z)), 0);
    return { events, point: s.view.point, metres: s.view.metres };
  }
  assert.deepEqual(play([16]), play([73, 8, 11, 220, 35, 21]));
});
test("a second order reuses the projected position, even on a reversal", () => {
  const s = setup();
  s.send(run);
  s.send(walk(-2, 8));
  s.advance(372);
  const [x, z] = s.view.point;
  s.send(walk(-2, -2));
  assert.deepEqual(s.view.point, [x, z]);
  s.advance(3);
  assert.ok(s.view.point[1] < z);
  const before = s.view.point;
  s.advance(225);
  assert.ok(s.view.point[1] < before[1]);
  s.advance(2400);
  assert.deepEqual(s.view.point, [-2, -2]);
});
test("unreachable and unregistered interactions cannot produce dialogue", () => {
  const s = createTravel(
    pathfinder([[1, 0, 2.5]]),
    new Map([["seller", { point: [1, 0], verbs: ["talk"] }]]),
    [-4, 0],
  );
  assert.equal(s.send(talk), false);
  assert.equal(s.send({ ...talk, id: "nobody" }), false);
  assert.equal(s.send({ ...talk, verb: "pet" }), false);
  assert.deepEqual(s.advance(6000), []);
});
test("a speaker that left the approach point cannot be addressed remotely", () => {
  const target = { point: [5, 0], verbs: ["talk"] };
  const s = createTravel(nav, new Map([["seller", target]]), [-4, 0]);
  s.send(talk);
  s.advance(600);
  target.point = [-2, -5];
  assert.deepEqual(s.advance(10000), [{ verb: "miss" }]);
  assert.equal(s.view.focus, null);
});
test("boarding uses the pier, not the point occupied by the boat", () => {
  const s = createTravel(
    nav,
    new Map([
      ["boat", { point: [-9.85, -1.5], verbs: ["board"], landing: pier }],
    ]),
    [4, 4],
  );
  assert.ok(s.send({ type: "act", id: "boat", verb: "board" }));
  const [event] = s.advance(20000);
  assert.equal(event.verb, "board");
  assert.deepEqual(s.view.point, pier);
});
test("chart rotation inverts world projection for every quadrant", () => {
  for (const yaw of [0, 1, Math.PI, 4.2, 6.1]) {
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const [x, z] = chartPoint(
      16 * (2 * c - 3 * s),
      16 * (2 * s + 3 * c),
      yaw,
      [-1, 2],
      16,
    );
    near(x, 1);
    near(z, 5);
  }
});
test("all residents have unique questions, responses and examine copy", () => {
  for (const n of Object.values(residents)) {
    assert.ok(n.opening && n.role && n.examine);
    assert.equal(new Set(n.replies.map((r) => r[0])).size, n.replies.length);
    assert.ok(n.replies.every(([question, answer]) => question && answer));
  }
  for (const t of Object.values(fixtures)) assert.ok(t.name && t.examine);
});

test("a redirect releases a moving resident without shifting the replayed route", () => {
  const person = { point: [4, 0], verbs: ["talk"] };
  const s = createTravel(nav, new Map([["seller", person]]), [4, 4]);
  s.send(talk);
  s.advance(230);
  s.send(walk(-3, 4));
  person.point[0] = -4;
  s.advance(369.9);
  const [x, z] = s.view.point;
  s.advance(0.1);
  assert.ok(Math.hypot(x - s.view.point[0], z - s.view.point[1]) < 0.001);
  assert.equal(s.view.focus, null);
  assert.deepEqual(s.advance(6000), []);
});

test("invalid input doesn't replace a valid trip", () => {
  const s = setup();
  s.send(walk(-3, 2));
  for (const p of [null, [NaN, 2], [1, "2"], [1], [Infinity, 1]])
    assert.equal(s.send({ type: "walk", point: p }), false);
  assert.equal(s.send({ type: "pace", running: "no" }), false);
  s.advance(5000);
  assert.deepEqual(s.view.point, [-3, 2]);
});

test("segment tests reject tiny corner cuts and crossing the water beside the pier", () => {
  const map = pathfinder([
    [0, 0, 1, 1],
    [3, 3, 0.42],
  ]);
  assert.ok(!map.clear([0.9, 1.099], [1.099, 0.9]));
  assert.ok(!map.clear([2, 3.41999], [4.01, 3.41999]));
  assert.ok(!map.clear([-7, -3.6], [-4, 0]));
  assert.ok(map.clear([-7, -3.6], [-4, -3.4]));
  assert.ok(map.clear([-1, 1], [1, 1]));
});

test("dialogue only adjusts the camera if one actor would cover the other", async () => {
  const { conversationAngle } = await import("./view.mjs");
  const actor = { x: 1, z: 1 },
    speaker = { x: 1, z: 2 };
  for (const yaw of [0, Math.PI, Math.PI - 0.02, 0.41, Math.PI * 2 + 0.21]) {
    const turn = conversationAngle(yaw, actor, speaker);
    assert.ok(Math.abs(turn) <= 0.72);
    assert.ok(Math.abs(Math.sin(yaw + turn)) > 0.65);
  }
  near(conversationAngle(Math.PI / 2, actor, speaker), 0);
});
