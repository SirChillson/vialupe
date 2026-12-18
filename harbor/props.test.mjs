import test from "node:test";
import assert from "node:assert/strict";
import { Raycaster, DynamicDrawUsage } from "three";
import { batch, group, V } from "./shapes.mjs";
import { canopy, standard } from "./craft.mjs";
import { citizen } from "./citizen.mjs";
import { waters } from "./livelihood.mjs";
import { tackle } from "./fishing.mjs";

test("market timber stays below the sagging roof even at the end of a brace", () => {
  const frame = group();
  canopy(frame, "#b53922");
  frame.updateMatrixWorld(true);
  const v = V();
  frame.traverse((o) => {
    if (!o.isMesh || o.userData.wind) return;
    const attr = o.geometry.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      v.fromBufferAttribute(attr, i).applyMatrix4(o.matrixWorld);
      const j = Math.abs(v.z) * 5;
      const roof = 2.74 - j * 0.082 - 0.084 * Math.sin((j * Math.PI) / 5);
      assert.ok(v.y < roof, "Timber above the cloth at " + v.toArray());
    }
  });
});

test("standards survive batching with the top edge pinned and the pole rigid", () => {
  for (const sign of [1, -1]) {
    const g = group();
    standard(g, sign);
    batch(g);
    const mesh = g.children[0];
    const { position, freeEdge } = mesh.geometry.attributes;
    assert.ok(mesh.customDepthMaterial);
    let hem = false;
    for (let i = 0; i < position.count; i++) {
      const weight = freeEdge.getX(i);
      if (position.getY(i) >= 3.289 || Math.abs(position.getX(i)) < 0.06)
        assert.ok(weight < 0.0001);
      if (weight > 1.28) hem = true;
    }
    assert.ok(hem);
  }
});

test("the torch passes through the space enclosed by the fingers on every build", () => {
  for (const build of [0, 1, 2]) {
    const parent = group(null, 2, 0, 4, 1.41),
      actor = citizen(parent, { build }, { ground: false });
    const wrist = actor.sockets.leftHand;
    const axis = V(0.35, 1, 0.29).normalize();
    for (let i = 0; i < 10; i++) {
      actor.animate(i * 0.1, 0.1, 0.18, true);
      const handle = actor.carryTorch(i * 0.1, axis);
      const fist = wrist.getObjectByName("Grip");
      fist.updateWorldMatrix(true, true);
      const bore = V(0, 0, 1).transformDirection(fist.matrixWorld);
      assert.ok(bore.dot(axis) > 0.99999);
      assert.equal(wrist.getObjectByName("Hand").visible, false);
      const ray = new Raycaster(
        handle.clone().addScaledVector(axis, -0.16),
        axis,
        0,
        0.32,
      );
      assert.equal(ray.intersectObject(fist).length, 0);
      const outward = V(1, 0, 0).transformDirection(fist.matrixWorld);
      for (const side of [1, -1]) {
        const hit = new Raycaster(
          handle.clone().addScaledVector(axis, 0.015),
          outward.clone().multiplyScalar(side),
          0,
          0.1,
        ).intersectObject(fist)[0];
        assert.ok(hit && hit.distance > 0.032);
      }
    }
    actor.animate(1, 0.016);
    assert.ok(wrist.getObjectByName("Hand").visible);
    assert.equal(wrist.getObjectByName("Grip").visible, false);
    assert.equal(wrist.children.filter((o) => o.name === "Grip").length, 1);
  }
});

test("all three casts loop continuously, retain attached gear and release both hands on cancel", () => {
  const scene = group(),
    actor = citizen(scene, {}, { ground: false }),
    cast = tackle(scene);
  const gear = scene.getObjectByName("Fishing tackle");
  for (const [spot, tool] of [
    ["shallows", "line"],
    ["pilings", "rod"],
    ["cove", "net"],
  ]) {
    const {
      landing: [x, z],
      point: [a, b],
    } = waters[spot];
    actor.root.position.set(x, 0, z);
    actor.root.rotation.y = Math.atan2(a - x, b - z);
    const sample = (f) => {
      actor.animate(2, 0);
      cast(actor, { spot, tool }, 2, f);
      scene.updateMatrixWorld(true);
      const samples = [];
      for (const hand of [actor.sockets.rightHand, actor.sockets.leftHand]) {
        const fist = hand.children.find((o) => o.name === "Grip" && o.visible);
        assert.ok(fist);
        samples.push(...fist.matrixWorld.elements);
      }
      gear.traverseVisible((o) => {
        if (o.isMesh) {
          samples.push(...o.matrixWorld.elements);
          if (o.geometry.attributes.position.usage === DynamicDrawUsage)
            samples.push(...o.geometry.attributes.position.array);
        }
      });
      assert.ok(samples.every(Number.isFinite));
      return samples;
    };
    const first = sample(0);
    for (let i = 1; i < 75; i++) sample(i / 75);
    const last = sample(1);
    // The landed item vanishes on the loop boundary.
    assert.equal(last.length, first.length);
    assert.ok(
      last.every((v, i) => Math.abs(v - first[i]) < 1e-5),
      tool,
    );
    actor.animate(3, 0.016);
    cast(actor, null, 3, 0);
    assert.equal(gear.visible, false);
    for (const hand of [actor.sockets.rightHand, actor.sockets.leftHand])
      assert.ok(hand.getObjectByName("Hand").visible);
  }
});
