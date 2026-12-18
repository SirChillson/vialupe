import { V, clamp, group, batch, sin, cos } from "../shapes.mjs";
import { weaponModel } from "../arms.mjs";
import { kit, wielded } from "../arsenal.mjs";
import { solveLeg } from "./motion.mjs";
import { ankleHeight } from "./limbs.mjs";
import { socket } from "./grip.mjs";

export function ease(a, b, x) {
  const f = clamp((x - a) / (b - a), 0, 1);
  return f * f * (3 - 2 * f);
}
const pulse = (age, peak, hold, end) =>
  ease(0, peak, age) * (1 - ease(hold, end, age));
const down = V(0, -1, 0);

// Solve in the shoulder's parent space. The forearm inherits a small
// stretch along the upper arm, so correct its projected length as well.
function elbowAt(arm, target, pole, extra = 0) {
  const { joint, wrist } = arm;
  const delta = joint.parent.worldToLocal(target.clone()).sub(joint.position);
  const scale = joint.scale.y,
    u = arm.fore.position.length() * scale,
    l = wrist.position.length() + extra;
  const d = clamp(delta.length(), 0.085, u + l * scale - 0.0001);
  const dir = delta.normalize();
  const perpendicular = pole
    .clone()
    .addScaledVector(dir, -pole.dot(dir))
    .normalize();
  // Start with the cosine rule. Each pass corrects the forearm
  // component parallel to the upper arm in its unscaled frame.
  const k = 1 - 1 / (scale * scale);
  let along = (u * u + d * d - l * l) / (2 * d);
  for (let i = 0; i < 6; i++)
    along = (u * u + d * d - l * l - k * ((d * along) / u - u) ** 2) / (2 * d);
  return dir
    .multiplyScalar(along)
    .addScaledVector(
      perpendicular,
      Math.sqrt(Math.max(0, u * u - along * along)),
    );
}

// Each hand can roll independently around a common shaft. Project the
// elbow onto its cross section to keep the knuckles following the forearm
// rather than locking both wrists to the blade's cutting plane.
function reach(arm, point, axis, radius, flare = 0, blade = false) {
  const { a, joint, fore, width } = arm;
  const center = socket(a, width, radius, blade);
  const span = Math.hypot(center.x, center.y);
  const pole = V(a * (0.64 + 0.88 * flare), -1 + 1.12 * flare, -0.49);
  let elbow = elbowAt(arm, point, pole, span);
  const across = V(),
    wrist = V();
  for (let i = 0; i < 3; i++) {
    const pivot = joint.parent.localToWorld(elbow.clone().add(joint.position));
    const radial = point.clone().sub(pivot).projectOnPlane(axis);
    if (radial.lengthSq() < 1e-9)
      radial
        .copy(pole)
        .negate()
        .transformDirection(joint.parent.matrixWorld)
        .projectOnPlane(axis);
    radial.normalize();
    wrist
      .copy(point)
      .addScaledVector(radial, -span)
      .addScaledVector(axis, -center.z);
    across
      .crossVectors(axis, radial)
      .multiplyScalar(-center.y / span)
      .addScaledVector(radial, center.x / span);
    elbow = elbowAt(arm, wrist, pole);
  }
  joint.quaternion.setFromUnitVectors(down, elbow.normalize());
  fore.quaternion.identity();
  fore.quaternion.setFromUnitVectors(
    arm.wrist.position.clone().normalize(),
    fore.worldToLocal(wrist).normalize(),
  );
  return arm.grip(axis, radius, across, blade);
}
function mount(part, hand, axis, edge) {
  part.position.copy(hand);
  part.quaternion.setFromRotationMatrix(
    part.matrix.makeBasis(edge, axis, V().crossVectors(edge, axis)),
  );
}

// Lower the hips by bending the knees. Keep the feet planted while
// transferring weight from the rear leg to the leading (shield) side.
function plant({ pelvis, legs, drape }, guard, wind, cut, block) {
  if (guard < 0.001) return;
  pelvis.position.y -= guard * (0.047 + 0.043 * cut + 0.023 * block);
  pelvis.position.z += guard * (0.064 * cut - 0.024 * wind - 0.019 * block);
  for (const { a, hip, knee, foot } of legs) {
    const offset = 0.032 * a + guard * 0.134 * a - pelvis.position.z;
    const lateral = Math.tan(hip.rotation.z) * (0.918 - ankleHeight);
    const pose = solveLeg(
      Math.hypot(pelvis.position.y - ankleHeight, lateral),
      offset,
    );
    hip.rotation.x += (pose.hip - hip.rotation.x) * guard;
    knee.rotation.x += (pose.knee - knee.rotation.x) * guard;
    foot.rotation.x += (pose.ankle - foot.rotation.x) * guard;
    if (a === 1) foot.rotation.y -= 0.3 * guard;
  }
  drape(-legs[0].hip.rotation.x, -legs[1].hip.rotation.x);
}

// Offsets from the ready pose in actor space. During a thrust the point
// drops before the hand travels. During a slash it follows the hand.
const thrustOne = {
  back: 0.145,
  wide: 0.047,
  raise: -0.1,
  windYaw: 0.046,
  endYaw: 0.038,
  drop: 0.54,
};
const thrustTwo = {
  back: -0.016,
  wide: 0,
  raise: -0.1,
  windYaw: -0.035,
  endYaw: 0.038,
  drop: 0.61,
};
const slashOne = {
  back: 0.193,
  wide: 0.12,
  raise: 0.337,
  windYaw: -0.55,
  endYaw: 0.08,
  drop: 1.6,
};
const slashTwo = {
  back: 0.085,
  wide: 0.065,
  raise: 0.29,
  windYaw: -0.55,
  endYaw: -0.14,
  drop: 1.6,
};

export function armory(scene) {
  const parts = Object.fromEntries(
    kit.map((id) => {
      const p = group(scene);
      p.name = id;
      weaponModel(p, id);
      batch(p);
      p.visible = false;
      return [id, p];
    }),
  );
  return (actor, s, t, m) => {
    const { arms, torso, head, fit } = actor.rig;
    const id = s.equipment.weapon?.id,
      shield = s.equipment.offhand?.id === "shield";
    for (const [key, g] of Object.entries(parts))
      g.visible = !m.busy && (key === id || (key === "shield" && shield));
    if (m.busy || (!id && m.guard < 0.001)) return;

    const big = wielded(s).hands === 2;
    const thrust = !id || id === "dagger" || m.style === "Attack";
    const swing = thrust
      ? big
        ? thrustTwo
        : thrustOne
      : big
        ? slashTwo
        : slashOne;
    // The tick awards damage at 600 ms. Carry the edge through that
    // instant, then let the point settle before drawing the arm back.
    const age = m.swing;
    const end = big ? 1.36 : thrust ? 0.99 : 1.17;
    const aim = thrust ? pulse(age, 0.32, 0.65, end) : 0;
    const drive = ease(thrust ? 0.35 : 0.31, thrust ? 0.61 : 0.64, age);
    const wind = ease(0, thrust ? 0.33 : 0.31, age) * (1 - drive);
    const recover = ease(thrust ? 0.65 : 0.72, end, age);
    const cut = drive * (1 - recover);
    const arc = 4 * drive * (1 - drive);
    const hit = pulse(m.hurt, 0.095, 0.13, 0.42);
    const block = pulse(m.block ?? 10, 0.084, 0.21, 0.51);
    const anticipate = (m.incoming ?? 0) * (1 - block);
    const cover = block + 0.48 * anticipate;
    const parry = shield ? 0 : (block + 0.37 * anticipate) * (1 - wind - cut);
    const guard = m.guard,
      rest = 1 - guard;
    const stride = actor.motion.blend || 0;
    const breathe =
      0.012 * sin(t * 2.35) +
      stride * (0.024 * sin(12.56 * actor.motion.phase) - 0.035);
    const turn =
      -0.16 * guard -
      (big ? 0.14 : 0.33) * wind +
      (big ? 0.21 : 0.58) * cut -
      0.082 * block +
      0.115 * hit;
    torso.rotation.y += turn;
    torso.rotation.x +=
      0.082 * guard - 0.105 * wind + 0.247 * cut - 0.158 * hit - 0.036 * block;
    head.rotation.y -= turn * 0.9;
    head.rotation.x += 0.41 * guard - 0.16 * cut;
    head.rotation.z -= 0.16 * guard;
    plant(actor.rig, guard * (1 - stride), wind, cut, block);

    const root = actor.root;
    root.updateWorldMatrix(true, false);
    const direction = (v) => v.transformDirection(root.matrixWorld);
    const spot = (x, y, z) =>
      root.localToWorld(V(x, y, z).multiplyScalar(fit.height));
    const shoulder = fit.shoulder;
    // Keep the pommel clear of the shield on simultaneous attacks.
    const side =
      -(big ? 0.085 : shoulder + 0.112) -
      swing.wide * wind +
      (big ? 0.079 : (shoulder + 0.112) * (thrust ? 0.68 : 1.09)) * cut -
      (big ? 0.03 : 0.065) * arc +
      (big ? 0.034 : -0.067) * parry -
      (shield ? 0.106 * cut * cover : 0);
    const lift =
      (big ? 1.225 : 1.16) -
      (big ? -0.025 : 0.038) * rest +
      breathe +
      swing.raise * wind +
      (thrust ? 0.01 : 0.113) * arc -
      (thrust ? 0.225 : 0.265) * cut +
      0.042 * parry -
      0.05 * hit;
    const out =
      (big ? 0.47 : 0.449) -
      rest * (big ? 0.07 : 0.095) -
      swing.back * wind +
      (big ? 0.178 : 0.254) * cut +
      (thrust ? 0 : 0.062) * arc +
      (big ? -0.018 : 0.054) * parry;
    const pitch =
      (big ? 1.08 : 1.17) +
      0.02 * rest +
      (thrust ? 0 : 0.84) * wind -
      (big ? 0.87 : 1.0) * aim -
      swing.drop * cut -
      0.09 * parry;
    const yaw =
      (big ? 0.16 : 0.075) -
      rest * (big ? 0.71 : 0.24) +
      swing.windYaw * wind +
      swing.endYaw * cut -
      (thrust ? 0 : 0.39) * arc +
      0.18 * parry;
    const elevation = id ? pitch : 1.35 - 0.23 * cut;
    const axis = direction(
      V(sin(yaw) * cos(elevation), sin(elevation), cos(yaw) * cos(elevation)),
    );
    const edge = direction(V(cos(yaw), 0, -sin(yaw)));
    const bank = direction(V(0, 0, 1));
    axis.applyAxisAngle(bank, -0.39 * parry);
    edge.applyAxisAngle(bank, -0.39 * parry);
    edge.applyAxisAngle(axis, 1.14 - (thrust ? 0.28 : 0) * cut);
    const flare =
      0.69 * cut +
      0.12 * arc +
      0.37 * parry +
      (thrust ? 0.78 * wind + 0.16 * cut : 0);
    const hand = reach(
      arms[0],
      spot(side, lift, out),
      axis,
      id ? 0.027 : 0.006,
      flare,
      !!id,
    );
    if (id) mount(parts[id], hand, axis, edge);
    if (big) {
      reach(
        arms[1],
        hand.clone().addScaledVector(axis, -0.187),
        axis,
        0.027,
        flare * (thrust ? 0.47 : 1) - 0.13 * parry,
        true,
      );
    } else if (shield) {
      const brace =
        cover + (1 - cover) * (s.style === "Defense" ? 0.32 : 0) * guard;
      const a = 1.13 * rest + 0.49 * guard - 0.49 * brace + 0.33 * cut;

      const rim = direction(V(cos(a), 0, -sin(a)));
      const handle = direction(V(0, 1, 0)).applyAxisAngle(
        rim,
        -0.12 + 0.24 * rest - 0.115 * brace,
      );
      const pos = spot(
        shoulder +
          0.104 -
          (shoulder + 0.043) * brace +
          (0.074 + 0.19 * brace) * cut,
        1.108 -
          0.063 * rest +
          breathe -
          0.127 * brace +
          0.045 * cut -
          0.045 * hit,
        0.438 -
          0.137 * rest +
          0.047 * brace -
          0.178 * cut +
          0.042 * anticipate -
          0.05 * hit,
      );
      const grip = reach(arms[1], pos, handle, 0.023);
      mount(parts.shield, grip, handle, rim);
    } else if (guard && s.equipment.offhand?.id !== "torch") {
      // Lower the free hand back to the walking pose on disengage.
      const arm = arms[1];
      const target = spot(
        shoulder + 0.035 - 0.12 * block,
        1.14 + 0.08 * block + breathe,
        0.36 - 0.108 * cut,
      );
      const amount = ease(0, 0.86, guard);
      const high = arm.joint.quaternion.clone(),
        low = arm.fore.quaternion.clone();
      reach(arm, target, direction(V(0, 1, 0)), 0.006);
      if (amount < 1) {
        arm.joint.quaternion.slerp(high, 1 - amount);
        arm.fore.quaternion.slerp(low, 1 - amount);
        if (amount < 0.5) arm.relax();
      }
    }
  };
}
