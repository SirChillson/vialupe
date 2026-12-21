import assert from "node:assert/strict";
import test from "node:test";
import { Group, Raycaster, Vector3 } from "three";
import { citizen, options } from "./citizen.mjs";
import { describe, initial } from "./characters/catalog.mjs";
import { footTarget, solveLeg, WALK, RUN } from "./characters/motion.mjs";
import { thighLength, shinLength } from "./characters/limbs.mjs";

test("existing appearances receive valid new parts without overwriting saved ones", () => {
  const old = { build: 2, form: 1, style: 4, cloth: 6, scarf: 1 };
  assert.deepEqual(describe(old).look, { ...initial, ...old });
  assert.deepEqual(
    describe({ face: 18, shoes: -2, style: 1.5, skin: null }).look,
    initial,
  );
  assert.notEqual(describe({ form: 1 }).fit.shoulder, describe().fit.shoulder);
});

test("the same catalog builds residents and player avatars with stable attachment points", () => {
  for (let i = 0; i < 6; i++) {
    const recipe = Object.fromEntries(
      Object.entries(options).map(([k, v]) => [k, i % v.length]),
    );
    const ch = citizen(new Group(), recipe, { ground: false });
    for (const part of [
      "head",
      "pelvis",
      "torso",
      "rightHand",
      "leftHand",
      "rightFoot",
      "leftFoot",
    ])
      assert.ok(ch.sockets[part]?.isGroup);
    for (let f = 0; f < 40; f++)
      ch.animate(f / 30, 1 / 30, (f < 20 ? WALK : RUN) / 30, f >= 20);
    ch.root.updateMatrixWorld(true);
    ch.root.traverse((m) => {
      if (!m.isMesh) return;
      for (const attr of Object.values(m.geometry.attributes))
        assert.ok(attr.array.every(Number.isFinite));
      assert.ok(m.matrixWorld.elements.every(Number.isFinite));
    });
  }
});
test("support foot rolls on its heel and toe, clears the floor during swing and plants at world speed", () => {
  for (const [r, stride] of [
    [0, 1.483],
    [1, 2.686],
  ]) {
    let peak = 0;
    for (let i = 0; i <= 200; i++) {
      const p = i / 200,
        { roll, y, z } = footTarget(p, r, stride);
      const floor =
        y -
        0.098 * Math.cos(roll) -
        (roll > 0 ? 0.218 : -0.084) * Math.sin(roll);
      peak = Math.max(peak, floor);
      assert.ok(floor > -0.0005);
      if (p > 0.12 && p < 0.21) {
        assert.ok(Math.abs(floor) < 1e-6);
        assert.ok(Math.abs(p * stride + z - (r ? 0.309 : 0.341)) < 1e-6);
      }
    }
    assert.ok(peak > (r ? 0.14 : 0.04));
    for (const c of ["roll", "y", "z"])
      assert.ok(
        Math.abs(footTarget(0, r, stride)[c] - footTarget(1, r, stride)[c]) <
          0.0001,
      );
  }
});
test("leg joint angles reconstruct reachable ankle positions", () => {
  for (const [down, z] of [
    [0.76, -0.2],
    [0.65, 0.34],
    [0.81, 0],
  ]) {
    const { hip, knee, ankle } = solveLeg(down, z);
    assert.ok(Math.abs(hip + knee + ankle) < 1e-7);
    assert.ok(
      Math.abs(
        thighLength * Math.cos(hip) + shinLength * Math.cos(hip + knee) - down,
      ) < 1e-6,
    );
    assert.ok(
      Math.abs(
        -thighLength * Math.sin(hip) - shinLength * Math.sin(hip + knee) - z,
      ) < 1e-6,
    );
  }
});
test("steady strides agree at 30 and 120 frames per second", () => {
  function sample(fps) {
    const actor = citizen(new Group(), initial, { ground: false });
    for (let i = 1; i <= fps * 2; i++)
      actor.animate(i / fps, 1 / fps, WALK / fps);
    return Object.values(actor.sockets).map((obj) =>
      obj.getWorldPosition(new Vector3()),
    );
  }
  const a = sample(30),
    b = sample(120);
  for (const [i, p] of a.entries()) assert.ok(p.distanceTo(b[i]) < 0.0001);
});

test("running has one smooth rise and fall per step across every frame and build", () => {
  for (const build of [0, 1, 2])
    for (const form of [0, 1]) {
      const motion = { phase: 0, run: 1, blend: 1 };
      const actor = citizen(
        new Group(),
        { build, form },
        { ground: false, motion },
      );
      const { pelvis, head, rightFoot, leftFoot } = actor.sockets;
      let peaks = 0,
        previousDelta = 0,
        previousY = pelvis.position.y;
      const point = new Vector3();

      for (let frame = 1; frame <= 200; frame++) {
        const dt = (2.686 * describe({ build, form }).fit.height) / 200 / RUN;
        actor.animate(frame * dt, dt, dt * RUN, true);
        const delta = pelvis.position.y - previousY;
        if (previousDelta > 0 && delta <= 0) peaks++;
        for (const ankle of [rightFoot, leftFoot]) {
          assert.ok(
            ankle.parent.rotation.x > 0.25,
            "knee locked at full extension",
          );
        }
        previousDelta = delta;
        previousY = pelvis.position.y;
      }
      assert.equal(peaks, 2);
      let previousHead = head.getWorldPosition(point).y;
      for (let i = 1; i <= 90; i++) {
        actor.animate(i / 60, 1 / 60, RUN / 60, true);
        const y = head.getWorldPosition(point).y;
        assert.ok(
          Math.abs(y - previousHead) < 0.011,
          "unexpected head jump at 60 Hz",
        );
        previousHead = y;
      }
    }
});

test("changing pace preserves stride phase with uneven frame timing", () => {
  function sample(deltas) {
    const motion = { phase: 0.17, blend: 1 };
    const actor = citizen(new Group(), initial, { ground: false, motion });
    let t = 0;
    for (const sprint of [true, false, true]) {
      for (const dt of deltas) {
        t += dt;
        actor.animate(t, dt, (sprint ? RUN : WALK) * dt, sprint);
      }
    }
    return motion.phase;
  }
  const even = sample(Array(24).fill(1 / 120));
  assert.ok(Math.abs(even - sample([0.01, 0.04, 0.025, 0.045, 0.08])) < 1e-8);
  assert.ok(Math.abs(even - sample(Array(6).fill(1 / 30))) < 1e-8);
});

test("the mantle moves below a fixed collar and its embroidered edge follows the fabric", () => {
  const ch = citizen(new Group(), { outfit: 2 }, { ground: false });
  const mantle = ch.root.getObjectByName("Mantle");
  assert.equal(mantle.parent, ch.sockets.torso);
  const { position, uv } = mantle.geometry.attributes;
  const rest = position.array.slice(),
    pattern = uv.array.slice();
  ch.animate(1, 0.17, RUN * 0.17, true);
  let moved = 0;
  for (let i = 0; i < position.count; i++) {
    const distance = Math.abs(position.getZ(i) - rest[i * 3 + 2]);
    if (uv.getY(i) === 0) assert.equal(distance, 0);
    if (uv.getY(i) === 1 && distance > 0.04) moved++;
  }
  assert.ok(moved > 10);
  assert.deepEqual(uv.array, pattern);
});

test("the legs clear both tunic lengths through a running stride", () => {
  const a = new Vector3(),
    b = new Vector3(),
    direction = new Vector3(),
    ray = new Raycaster();
  for (const form of [0, 1])
    for (const build of [0, 1, 2])
      for (const outfit of [0, 4]) {
        const look = { form, build, outfit };
        const motion = { phase: 0, run: 1, blend: 1 };
        const ch = citizen(new Group(), look, { ground: false, motion });
        const skirt = ch.root.getObjectByName("Tunic hem");
        const legs = [];
        ch.root.traverse((o) => {
          if (o.name === "Thigh" || o.name === "Calf") legs.push(o.children[0]);
        });
        assert.equal(legs.length, 4);
        // Cast along each unique triangle edge in world space. This checks the
        // cloth between its vertices, where the knee used to break through.
        const { index, attributes } = skirt.geometry;
        const edges = new Map();
        for (let i = 0; i < index.count; i += 3) {
          for (let k = 0; k < 3; k++) {
            const u = index.getX(i + k),
              v = index.getX(i + ((k + 1) % 3));
            edges.set(
              Math.min(u, v) * attributes.position.count + Math.max(u, v),
              [u, v],
            );
          }
        }
        const dt = (2.686 * describe(look).fit.height) / 26 / RUN;
        for (let frame = 1; frame <= 26; frame++) {
          ch.animate(frame * dt, dt, dt * RUN, true);
          ch.root.updateMatrixWorld(true);
          for (const [u, v] of edges.values()) {
            a.fromBufferAttribute(attributes.position, u).applyMatrix4(
              skirt.matrixWorld,
            );
            b.fromBufferAttribute(attributes.position, v).applyMatrix4(
              skirt.matrixWorld,
            );
            ray.set(a, direction.subVectors(b, a).normalize());
            ray.far = a.distanceTo(b);
            if (ray.intersectObjects(legs, false).length)
              assert.fail(
                "Clipping at frame " + frame + " for " + JSON.stringify(look),
              );
          }
        }
      }
});

test("resting expressions are distinct, survive blinks and default safely on old saves", () => {
  assert.equal(describe({ expression: 999 }).look.expression, 0);
  assert.equal(options.expression[describe({}).look.expression], "Wry");
  const poses = new Set();
  for (const [expression, name] of options.expression.entries()) {
    const actor = citizen(new Group(), { expression }, { ground: false });
    const head = actor.rig.head;
    const lids = head.getObjectByName("Lids");
    assert.equal(actor.face.rest, name);
    actor.animate(1.57, 1 / 60);
    assert.ok(lids.scale.y < head.userData.unit * 0.3);
    actor.animate(2.45, 1 / 60);
    assert.equal(lids.scale.y, head.userData.unit * actor.face.aperture);
    poses.add(
      head
        .getObjectByName("Expression")
        .children[0].geometry.attributes.position.array.join(","),
    );
  }
  assert.equal(poses.size, options.expression.length);
});
test("interrupting a line restores lips, jaw and brows exactly, including on bearded faces", () => {
  const create = () =>
    citizen(new Group(), { beard: 2, expression: 3 }, { ground: false });
  const actor = create(),
    neighbour = create();
  const positions = (actor, name) =>
    actor.rig.head.getObjectByName(name).children[0].geometry.attributes
      .position.array;
  const rest = positions(actor, "Expression").slice();
  const chin = positions(actor, "Portrait").slice();
  actor.face.cue("shout")(0.25, 1, 0.2, 0);
  assert.ok(!rest.every((x, i) => x === positions(actor, "Expression")[i]));
  assert.ok(!chin.every((x, i) => x === positions(actor, "Portrait")[i]));
  assert.deepEqual(positions(neighbour, "Expression"), rest);
  actor.face.cue("startled")(0, 0, 0, 0, true);
  assert.ok(actor.face.aperture > 1);
  assert.deepEqual(positions(actor, "Portrait"), chin);
  actor.face.cue()(0.4, 1, 0.7, 3);
  actor.face.reset();
  assert.deepEqual(positions(actor, "Expression"), rest);
  assert.deepEqual(positions(actor, "Portrait"), chin);
  assert.equal(actor.face.aperture, neighbour.face.aperture);
});
