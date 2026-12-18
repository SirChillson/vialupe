import { V, clamp, group, batch, sin, cos } from "../shapes.mjs";
import { weaponModel } from "../arms.mjs";
import { kit, wielded } from "../arsenal.mjs";

export function ease(a, b, x) {
  const f = clamp((x - a) / (b - a), 0, 1);
  return f * f * (3 - 2 * f);
}
// Two-bone solve in the torso frame, with an elbow pole to the outside.
// The wrist is offset from the centre of the shaft just as in grip.mjs.
function reach(arm, point, axis, across, radius) {
  const { a, joint, fore, width } = arm;
  const up = V().crossVectors(axis, across).normalize();
  const wrist = point
    .clone()
    .addScaledVector(across, a * (radius + 0.006))
    .addScaledVector(up, 0.105 * width + radius * 0.33);
  const delta = joint.parent.worldToLocal(wrist.clone()).sub(joint.position);
  const u = 0.318 * joint.scale.y,
    l = 0.279;
  const d = clamp(delta.length(), 0.09, u + l - 0.0001);
  const along = (u * u - l * l + d * d) / (2 * d);
  const dir = delta.normalize();
  const pole = V(a * 0.82, -0.96, -0.48);
  pole.addScaledVector(dir, -pole.dot(dir)).normalize();
  const elbow = dir
    .clone()
    .multiplyScalar(along)
    .addScaledVector(pole, Math.sqrt(Math.max(0, u * u - along * along)));
  const down = V(0, -1, 0);
  joint.quaternion.setFromUnitVectors(down, elbow.normalize());
  fore.quaternion.identity();
  fore.quaternion.setFromUnitVectors(
    arm.wrist.position.clone().normalize(),
    fore.worldToLocal(wrist).normalize(),
  );
  return arm.grip(axis, radius, across);
}

export function armory(scene) {
  const parts = Object.fromEntries(
    kit.map((id) => {
      const p = group(scene);
      weaponModel(p, id);
      batch(p);
      p.visible = false;
      return [id, p];
    }),
  );
  return (actor, s, t, m) => {
    const { arms, torso, head, pelvis, fit } = actor.rig;
    const id = s.equipment.weapon?.id,
      shield = s.equipment.offhand?.id === "shield";
    for (const [key, g] of Object.entries(parts))
      g.visible = !m.busy && (key === id || (key === "shield" && shield));
    if (m.busy || (!id && !m.guard)) return;
    const big = wielded(s).hands === 2,
      quick = id === "dagger";
    const stab = quick || (m.style === "Attack" && !big);
    const wind = ease(0, 0.35, m.swing) * (1 - ease(0.36, 0.6, m.swing));
    const strike =
      ease(0.35, 0.6, m.swing) * (1 - ease(0.64, big ? 1.34 : 0.98, m.swing));
    const recoil = ease(0, 0.09, m.hurt) * (1 - ease(0.11, 0.37, m.hurt));
    const guard = m.guard;
    const rest = 1 - guard;
    const heave = 0.017 * sin(3.9 * t) + 0.021 * m.moving * sin(t * 11);
    const turn = guard * (-0.14 - 0.29 * wind + 0.52 * strike + 0.21 * recoil);
    torso.rotation.y += turn;
    torso.rotation.x +=
      guard * (0.07 - 0.097 * wind + 0.225 * strike - 0.123 * recoil);
    head.rotation.y -= turn * 0.84;
    head.rotation.x += 0.38 * guard;
    pelvis.position.y -= 0.043 * guard + 0.039 * strike;
    const root = actor.root;
    const direction = (v) => v.transformDirection(root.matrixWorld);
    root.updateWorldMatrix(true, false);
    const spot = (x, y, z) =>
      root.localToWorld(V(x, y, z).multiplyScalar(fit.height));
    const centered = big ? 0.108 : fit.shoulder + 0.07;
    const side =
      -centered -
      (big ? 0 : 0.071) * rest -
      0.074 * wind +
      (stab ? 0.091 : 0.19) * strike;
    const lift =
      (big ? 1.24 : 1.14) +
      heave -
      rest * (big ? 0.1 : 0.298) +
      (stab ? 0.037 : 0.304) * wind -
      (quick ? 0.217 : big ? 0.075 : 0.122) * strike;
    const out =
      (big ? 0.468 : 0.421) -
      rest * (big ? 0.03 : 0.176) -
      0.13 * wind +
      (big ? 0.032 : 0.185) * strike;
    const pitch =
      (big ? 0.86 : 0.61) +
      rest * (big ? -0.27 : -1.29) +
      (stab ? 0.27 : 0.94) * wind -
      (quick ? 1.2 : big ? 1.32 : 1.14) * strike;
    const yaw =
      (big ? 0.13 : 0.223) -
      0.51 * rest -
      0.48 * wind +
      (stab ? -0.103 : 0.34) * strike;
    const axis = direction(
      V(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)),
    );
    const across = direction(V(cos(yaw), 0, -sin(yaw)));
    const hand = reach(
      arms[0],
      spot(side, lift, out),
      axis,
      across,
      id ? 0.027 : 0.006,
    );
    if (id) {
      const p = parts[id];
      p.position.copy(hand);
      p.quaternion.setFromRotationMatrix(
        p.matrix.makeBasis(across, axis, V().crossVectors(across, axis)),
      );
    }
    if (big) {
      const bottom = hand.clone().addScaledVector(axis, -0.187);
      reach(arms[1], bottom, axis, across, 0.027);
    } else if (shield) {
      const block = recoil + (s.style === "Defense" ? 0.38 : 0) * guard;
      const a = 0.82 * rest + 0.41 * guard - 0.37 * block;
      const shieldAxis = direction(V(0, 1, 0)),
        edge = direction(V(cos(a), 0, -sin(a)));
      const pos = spot(
        fit.shoulder + 0.141 - 0.18 * block,
        1.145 - 0.154 * rest + heave + 0.064 * block,
        0.41 - 0.195 * rest + 0.036 * block,
      );
      const p = parts.shield;
      p.position.copy(reach(arms[1], pos, shieldAxis, edge, 0.023));
      p.quaternion.setFromRotationMatrix(
        p.matrix.makeBasis(
          edge,
          shieldAxis,
          V().crossVectors(edge, shieldAxis),
        ),
      );
    } else if (guard && s.equipment.offhand?.id !== "torch") {
      reach(
        arms[1],
        spot(fit.shoulder + 0.06, 1.15, 0.37),
        direction(V(0, 1, 0)),
        direction(V(1, 0, 0)),
        0.006,
      );
    }
  };
}
