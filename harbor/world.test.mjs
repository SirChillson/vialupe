import { createTravel } from "./travel.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { items, createLife, readLife, act, count } from "./livelihood.mjs";
import { dropPoint } from "./pickups.mjs";
import { port } from "./port.mjs";
import { rounds, circuit } from "./routines.mjs";
import {
  grounds,
  trails,
  roads,
  river,
  floorY,
  quay,
  spring,
} from "./town.mjs";
import { shortestTurn } from "./navigation.mjs";

// Use the shipped scene and collision registrations. Canvas paint is the
// only browser dependency of the geometry builders and is tested in WebGL.
function loadHarbor() {
  class Path {
    moveTo() {}
    lineTo() {}
    closePath() {}
  }
  const noop = () => {};
  const context = {
    createRadialGradient: () => ({ addColorStop: noop }),
    getTransform: () => ({ inverse: noop }),
    createPattern: () => ({ setTransform: noop }),
  };
  for (const name of "arc beginPath clip drawImage ellipse fill fillRect lineTo moveTo resetTransform restore rotate save scale setLineDash stroke translate".split(
    " ",
  ))
    context[name] = noop;
  globalThis.Path2D = Path;
  globalThis.document = {
    createElement: () => ({ getContext: () => context }),
  };
  try {
    return port(new Scene());
  } finally {
    delete globalThis.Path2D;
    delete globalThis.document;
  }
}
const world = loadHarbor(),
  nav = world.nav;
function reachable(a, b) {
  assert.ok(nav.free(...b), "Blocked endpoint " + b);
  const path = nav.route(a, b);
  let last = a;
  for (const p of path) {
    assert.ok(
      nav.clear(last, p),
      "Segment cuts through scenery " + last + " to " + p,
    );
    last = p;
  }
  assert.ok(
    Math.hypot(last[0] - b[0], last[1] - b[1]) < 0.18,
    "Route ended at " + last + " instead of " + b,
  );
}
test("all activity floors stay clear and have a route from the dock", () => {
  for (const [name, [x, z, r]] of Object.entries(grounds)) {
    reachable([0, 0.29], [x, z]);
    for (let u = -r; u <= r; u += 0.25)
      for (let v = -r; v <= r; v += 0.25) {
        if (u * u + v * v <= r * r)
          assert.ok(
            nav.free(x + u, z + v),
            name + " blocked at " + [x + u, z + v],
          );
      }
  }
  for (const target of world.targets.values())
    if (target.landing) reachable([0, 0.29], target.landing);
});
test("the avenues meet at the fountain and tracks do not run through scenery", () => {
  for (const road of [...roads, ...trails]) {
    for (let i = 1; i < road.length; i++) {
      const [x, z] = road[i - 1],
        [u, v] = road[i],
        n = Math.ceil(Math.hypot(u - x, v - z) * 7);
      for (let j = 0; j <= n; j++) {
        const a = x + ((u - x) * j) / n,
          b = z + ((v - z) * j) / n;
        if (
          a < quay.west + 0.27 ||
          Math.hypot(a - spring[0], b - spring[1]) < 1.8
        )
          continue;
        assert.ok(nav.free(a, b), "Blocked road at " + [a, b]);
      }
    }
  }
});
test("long clicks cross on a deck, never through open water", () => {
  assert.ok(!nav.free(75, 0));
  assert.ok(!nav.clear([66, 0], [84, 0]));
  for (const z of river.crossings) {
    assert.ok(nav.clear([70, z], [80, z]));
    for (let x = 71; x <= 79; x += 0.5) assert.equal(floorY(x, z), 0);
  }
  reachable([66, 0], [98, 11]);
  reachable([98, 11], [0, 0.29]);
});
test("residents reach their work stops and wait while addressed", () => {
  for (const [id, plan] of Object.entries(rounds)) {
    const stops = plan.stops.map(([x, z]) => [x, z]);
    for (const [i, p] of stops.entries())
      reachable(p, stops[(i + 1) % stops.length]);
    const actor = {
      point: stops[0].slice(),
      root: { rotation: { y: plan.stops[0][3] } },
    };
    const advance = circuit(nav, plan),
      player = { x: -7, z: -4 };
    const visited = new Set();
    for (let i = 0; i < 1800; i++) {
      const before = actor.point.slice(),
        held = i >= 55 && i < 88;
      const [moved, yaw] = advance(actor, 0.1, player, held);
      if (held) assert.deepEqual(actor.point, before);
      assert.ok(moved <= plan.speed * 0.1 + 1e-6);
      assert.ok(nav.free(...actor.point), id + " clipped scenery");
      actor.root.rotation.y += shortestTurn(actor.root.rotation.y, yaw) * 0.63;
      for (const [j, [x, z]] of stops.entries())
        if (Math.hypot(x - actor.point[0], z - actor.point[1]) < 0.05)
          visited.add(j);
    }
    assert.equal(visited.size, stops.length, id + " stuck");
  }
});

test("the entire mill rotor clears the roof, entry and lintel at any angle", () => {
  const rotor = world.targets
    .get("site-39-47")
    .root.getObjectByName("Mill sails");
  const pos = rotor.children[0].geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const sweep = Math.hypot(pos.getX(i), pos.getY(i));
    assert.ok(rotor.position.y - sweep > 2.55);
    assert.ok(rotor.position.z + pos.getZ(i) > 2.25);
  }
});

test("a resident passes a stationary player and returns to the original route", () => {
  const plan = rounds.Melas;
  const actor = {
    point: plan.stops[0].slice(0, 2),
    root: { rotation: { y: 1.48 } },
  };
  const walk = circuit(nav, plan);
  const player = { x: 75, z: -28 };
  let closest = Infinity;
  for (let i = 0; i < 920; i++) {
    const [step, yaw] = walk(actor, 1 / 60, player, false);
    assert.ok(step <= plan.speed / 60 + 1e-6);
    assert.ok(nav.free(...actor.point));
    actor.root.rotation.y += shortestTurn(actor.root.rotation.y, yaw) * 0.11;
    closest = Math.min(
      closest,
      Math.hypot(actor.point[0] - player.x, actor.point[1] - player.z),
    );
  }
  assert.ok(closest > 0.8);
  assert.ok(actor.point[0] > 82);
});

test("every item renders, survives a reload, and can be retrieved without moving other drops", () => {
  const life = createLife();
  const ids = Object.keys(items);
  life.bag.fill(null);
  const origin = [0, 0.29];
  for (const [index, id] of ids.entries()) {
    life.bag[index] = { id, qty: items[id].stack ? 17 : 1 };
    const point = dropPoint(nav, origin, life.ground);
    assert.ok(nav.clear(origin, point));
    assert.ok(
      life.ground.every(
        (v) => Math.hypot(point[0] - v.point[0], point[1] - v.point[1]) > 0.46,
      ),
    );
    assert.ifError(act(life, { type: "drop", index, point }).error);
  }
  const loaded = readLife(JSON.parse(JSON.stringify(life)));
  world.sites.sync(loaded);
  const meshes = new Set();
  const roots = ids.map((id, i) => {
    const target = world.targets.get("drop" + i);
    assert.ok(target.name.startsWith(items[id].name));
    assert.ok(target.root.visible);
    assert.deepEqual(target.point, life.ground[i].point);
    const mesh = target.root.children[0].children[0];
    assert.ok(mesh.geometry.attributes.position.count > 0);
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
    meshes.add(mesh.geometry);
    return target.root;
  });
  assert.equal(meshes.size, ids.length);
  for (const [i, id] of ids.entries()) {
    assert.deepEqual(world.targets.get("drop0").point, life.ground[i].point);
    assert.ifError(act(loaded, { type: "pickup", index: 0 }).error);
    assert.equal(count(loaded, id), items[id].stack ? 17 : 1);
    world.sites.sync(loaded);
  }
  for (const root of roots) {
    assert.ok(!root.visible);
    assert.equal(root.children.length, 0);
  }
});

test("multiple drops on a pier or bridge stay on the same walkable surface", () => {
  for (const origin of [
    [-8, -3.6],
    [75, 26],
    [75, -28],
  ]) {
    const ground = [];
    for (let i = 0; i < 12; i++) {
      const point = dropPoint(nav, origin, ground);
      assert.ok(nav.free(...point) && nav.clear(origin, point));
      ground.push({ point });
    }
  }
});

test("skipping the procession restores the cast and hands facial control to dialogue", () => {
  const { ritual, targets } = world;
  const nikos = targets.get("Nikos").face;
  const ione = targets.get("Ione").face;
  const eyes = () => [nikos.aperture, ione.aperture];
  const resting = eyes();
  ritual.procession(2.88, 0.016);
  const surprised = eyes();
  assert.notEqual(surprised[0], resting[0]);
  assert.notEqual(surprised[1], resting[1]);
  ritual.procession(4.5, 0.03);
  assert.deepEqual(eyes(), resting);
  nikos.cue("curious")(0.4, 0, 0, 0);
  ritual.procession(5, 0.016, false);
  assert.ok(nikos.aperture > 1);
  ritual.arrange({ stage: "offer" });
  assert.deepEqual(eyes(), resting);
});

test("the quay bank can be reached from spawn without crossing a prop", () => {
  const travel = createTravel(nav, world.targets);
  travel.send({ type: "act", id: "bank", verb: "bank" });
  const events = travel.advance(20000);
  assert.deepEqual(
    events.map((e) => e.verb),
    ["bank"],
  );
  const [x, z] = travel.view.point;
  const bank = world.targets.get("bank");
  assert.ok(nav.free(x, z));
  assert.ok(
    Math.hypot(x - bank.point[0], z - bank.point[1]) <= bank.reach + 0.2,
  );
});
