import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { atSea, onLand, pathfinder, shortestTurn } from "./navigation.mjs";
import { level, wave, floatBoat } from "./tide.mjs";

test("reachable paths avoid buildings and fountains without cutting through the quay", () => {
  const nav = pathfinder([
    [0, 0, 1, 1],
    [3, 0, 1.25],
    [-3, 0, 0.7, 2],
  ]);
  for (const [start, end] of [
    [
      [-4, 0.1],
      [5, 0.1],
    ],
    [
      [5, 3],
      [-9.32, -3.075],
    ],
    [
      [-9.32, -3.075],
      [5, 3],
    ],
  ]) {
    let last = start;
    const path = nav.route(start, end);
    assert.ok(path.length > 1);
    for (const p of path) {
      assert.ok(nav.free(...p));
      assert.ok(nav.clear(last, p));
      last = p;
    }
    assert.ok(Math.hypot(last[0] - end[0], last[1] - end[1]) < 0.21);
  }
});
test("clicks on scenery stop nearby and clear ground preserves the exact destination", () => {
  const { route, free } = pathfinder([[0, 0, 1]]);
  const result = route([0, -5], [0, 0]).at(-1);
  assert.ok(free(...result));
  assert.ok(Math.hypot(...result) < 1.1);
  assert.deepEqual(route([0, -5], [2.14, -4.93]), [[2.14, -4.93]]);
});
test("the pier is walkable and the bay excludes the pier and its moorings", () => {
  assert.ok(onLand(-9.32, -3.075));
  assert.ok(!onLand(-9.32, -1.5));
  assert.ok(!atSea(-9.32, -3.075));
  assert.ok(atSea(-12, 5));
  for (let x = -40; x <= 15; x++)
    for (let z = -13; z <= 18; z++) assert.ok(!(atSea(x, z) && onLand(x, z)));
});
test("turn smoothly across the angle wrap", () => {
  assert.ok(
    Math.abs(shortestTurn(Math.PI - 0.02, -Math.PI + 0.03) - 0.05) < 1e-7,
  );
});
test("skiff follows waves continuously and stays inside the displacement envelope", () => {
  const skiff = new Group();
  skiff.position.set(-15, level, 3);
  skiff.rotation.y = 1.1;
  let lo = level,
    hi = level;
  for (let i = 0; i < 600; i++) {
    const prev = skiff.position.y,
      t = i / 60;
    floatBoat(skiff, t);
    lo = Math.min(lo, skiff.position.y);
    hi = Math.max(hi, skiff.position.y);
    assert.ok(Math.abs(wave(-15, 3, t) - level) <= 0.107);
    assert.ok(Math.abs(skiff.position.y - level) <= 0.107);
    if (i) assert.ok(Math.abs(prev - skiff.position.y) < 0.005);
    assert.ok(
      Math.abs(skiff.rotation.z) < 0.15 && Math.abs(skiff.rotation.x) < 0.1,
    );
  }
  assert.ok(hi - lo > 0.05);
});
