import { V, clamp, group, batch, sin, cos } from "../shapes.mjs";
import { weaponModel, shieldBand, shieldGrip } from "../arms.mjs";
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
function reach(
  arm,
  point,
  axis,
  radius,
  flare = 0,
  blade = false,
  relaxed = 0,
) {
  const { a, joint, fore, width } = arm;
  const center = socket(a, width, radius, blade);
  const span = Math.hypot(center.x, center.y);
  const pole = V(a * (0.64 + 0.88 * flare), -1 + 1.12 * flare, -0.49);
  // The pommel hand approaches across the belt. Keep that elbow
  // forward as the grip lifts so its wrist can't roll over the hilt.
  if (relaxed)
    pole.lerp(
      a > 0 && blade ? V(0.64, -1, 0.16) : V(a * 0.13, -0.28, -1),
      relaxed,
    );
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
  pelvis.position.y -= guard * (0.047 + 0.043 * cut + 0.057 * block);
  pelvis.position.z += guard * (0.119 * cut - 0.059 * wind - 0.047 * block);
  for (const { a, hip, knee, foot } of legs) {
    const offset = 0.032 * a + guard * 0.162 * a - pelvis.position.z;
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

// Poses in the actor's frame, in metres and radians. The point travels
// independently of the hilt so a turn can lead the elbows and blade.
const mix = (a, b, u) => a + (b - a) * u;
function pose(x, y, z, pitch, yaw, flare = 0) {
  return { x, y, z, pitch, yaw, flare };
}
function blend(a, b, t, rotation = t) {
  return pose(
    mix(a.x, b.x, t),
    mix(a.y, b.y, t),
    mix(a.z, b.z, t),
    mix(a.pitch, b.pitch, rotation),
    mix(a.yaw, b.yaw, rotation),
    mix(a.flare, b.flare, t),
  );
}

// Carry weight from the shoulder. Swing the upper arm first and let
// the elbow open behind the hip. Both arms share the planted foot cycle.
function carry(actor, t, big, shield) {
  const { armCycle, blend: walk, run } = actor.motion;
  const { arms, fit, pelvis } = actor.rig;
  const sprint = walk * run;
  const step = -cos(armCycle) * walk;
  // A little follow-through at the grip, still within the same step.
  const lag = -cos(armCycle - 0.15) * walk;
  const breath = (1 - walk) * sin(2.32 * t);
  const shift = (1 - walk) * sin(1.39 * t);
  if (big) {
    // A low diagonal across the thighs leaves room for the leading knee.
    const broad = Math.max(0, fit.shoulder - 0.2);
    const lean = Math.max(0, 0.2 - fit.shoulder);
    return {
      blade: pose(
        -0.08 - 0.03 * walk + 0.053 * step + 0.012 * shift,
        pelvis.position.y -
          0.077 +
          0.43 * broad +
          0.28 * lean +
          0.036 * step +
          0.011 * breath +
          0.055 * sprint +
          0.031 * walk,
        0.365 +
          0.59 * broad -
          0.15 * lean +
          0.068 * step +
          0.061 * walk +
          0.095 * sprint +
          0.012 * breath,
        -0.243 + 0.034 * walk + 0.112 * sprint + 0.074 * lag + 0.02 * breath,
        -0.67 + 0.08 * step + 0.034 * shift,
      ),
    };
  }
  function pendulum(arm) {
    const { a, joint, fore, wrist, width } = arm;
    const side = -a;
    const upper =
      -0.158 -
      0.15 * sprint +
      side * step * (0.24 + 0.108 * run) +
      0.021 * shift;
    const lower =
      0.23 +
      0.096 * walk +
      0.235 * sprint +
      side * lag * (0.28 + 0.17 * run) +
      0.028 * breath;
    if (a > 0) return { upper: upper * 0.82, lower: lower + 0.098 };
    const start = actor.root
      .worldToLocal(joint.getWorldPosition(V()))
      .divideScalar(fit.height);
    const u = fore.position.length() * joint.scale.y;
    const l = wrist.position.length() * joint.scale.y;
    const palm = (0.11 * width) / fit.height;
    const x =
      start.x -
      (0.078 + 0.038 * fit.arm + 0.015 * walk) +
      (shield ? 0.017 + 0.012 * walk : 0);
    const y =
      start.y -
      fit.torso * (u * cos(upper) + l * cos(lower)) -
      palm * cos(lower) +
      0.011;
    const z = start.z + u * sin(upper) + (l + palm) * sin(lower);
    return pose(x, y, z, lower - 0.62 - 0.11 * lag, -0.16 + 0.036 * shift);
  }
  return { blade: pendulum(arms[0]), shield: pendulum(arms[1]) };
}

function stroke(age, big, thrust) {
  const end = big ? 1.35 : thrust ? 0.94 : 1.12;
  const settle = ease(thrust ? 0.637 : 0.73, end, age);
  const wind = ease(0, 0.285, age);
  const drive = ease(0.301, 0.608, age);
  const edge = ease(0.352, 0.636, age);
  const shift = ease(0.238, 0.544, age);
  return {
    wind,
    drive,
    edge,
    coil: ease(0, 0.245, age) * (1 - shift),
    push: shift * (1 - settle),
    arc: 4 * drive * (1 - drive),
    follow: thrust ? 0 : ease(0.55, 0.745, age) * (1 - ease(0.753, end, age)),
    settle,
  };
}

function attackPath(ready, big, thrust, stroke, shoulder) {
  const { wind, drive, edge, arc, follow, settle } = stroke;
  const broad = Math.max(0, shoulder - 0.21);
  let raised, extended;
  if (thrust) {
    raised = big
      ? pose(-0.155, 1.098, 0.405, 0.19, 0.08, 0.33)
      : pose(-shoulder - 0.13, 1.037, 0.212, 0.16, 0.084, 0.81);
    extended = big
      ? pose(-0.045, 1.059, 0.894, -0.411, 0.08, 0.8)
      : pose(-0.061, 1.0, 0.893, -0.359, 0.059, 0.79);
  } else {
    raised = big
      ? pose(
          -0.286 + 0.35 * broad,
          1.71,
          0.155 + 0.65 * broad,
          2.209,
          0.68,
          0.36,
        )
      : pose(-shoulder - 0.237, 1.682, 0.052 + 0.49 * broad, 2.284, 0.33, 0.66);
    extended = big
      ? pose(-0.019, 1.047, 0.904, -0.488, 0.01, 0.72)
      : pose(0.018, 1.009, 0.889, -0.463, 0.08, 0.8);
  }
  const path = blend(blend(ready, raised, wind), extended, drive, edge);
  path.x -= (thrust ? 0.022 : 0.089 - 0.53 * broad) * arc;
  path.y += (thrust ? 0.026 : 0.164 - 0.16 * broad) * arc;
  path.z += (thrust ? 0.024 : 0.14) * arc;
  path.yaw -= (thrust ? 0 : 0.46) * arc;
  const result = blend(path, ready, settle);
  result.x += follow * (big ? 0.11 : 0.15);
  result.y -= follow * 0.139;
  result.z -= follow * 0.122;
  result.pitch -= follow * 0.155;
  result.yaw += follow * 0.36;
  return result;
}

// Drive the upper arm and forearm, then seat the shield on the arm.
// Local +X goes from the rim grip toward the elbow, +Z faces outward.
function carryShield(
  actor,
  board,
  band,
  rest,
  { guard, protect, push, coil, hit, block, shove },
) {
  const { arms, fit } = actor.rig;
  const arm = arms[1],
    { joint, fore, wrist } = arm;
  const origin = joint.getWorldPosition(V());
  const start = actor.root
    .worldToLocal(origin.clone())
    .divideScalar(fit.height);
  const dir = (v) => v.transformDirection(actor.root.matrixWorld);
  const upper = V(
    0.046 + 0.017 * fit.arm,
    -0.29 * cos(rest.upper),
    0.32 * sin(rest.upper),
  );
  const ready = V(
    fit.shoulder + 0.047 + 0.044 * push,
    1.003 + 0.055 * coil,
    0.158 - 0.111 * push + 0.072 * coil - 0.062 * hit,
  );
  const brace = V(
    0.197 + 0.39 * push + 0.108 * coil,
    1.064 - 0.094 * block + 0.047 * shove,
    0.49 - 0.38 * push + 0.114 * shove - 0.062 * block,
  );
  upper.lerp(ready.lerp(brace, protect).sub(start), guard);
  joint.quaternion.setFromUnitVectors(
    down,
    joint.parent
      .worldToLocal(origin.add(dir(upper)))
      .sub(joint.position)
      .normalize(),
  );

  // Lift the rim on approach, bring the elbow through on a block and
  // turn the disc edge-on while the sword crosses the centre line.
  const lift = mix(
    rest.lower,
    mix(1.67 + 0.12 * push, 1.37 - 0.13 * block + 0.13 * shove, protect),
    guard,
  );
  const yaw = mix(
    -0.044,
    mix(0.39 - 0.32 * push, 1.16 - 0.74 * push, protect),
    guard,
  );
  const normal = dir(V(cos(yaw), 0, sin(yaw)));
  const rail = dir(V(sin(yaw) * sin(lift), cos(lift), -cos(yaw) * sin(lift)));
  const handle = V().crossVectors(normal, rail);
  // Let the lower rim clear the satchel as the arm passes the hip.
  const tilt = 0.095 * (1 - guard);
  rail.applyAxisAngle(handle, tilt);
  normal.applyAxisAngle(handle, tilt);
  const elbow = fore.getWorldPosition(V());
  fore.quaternion.setFromUnitVectors(
    wrist.position.clone().normalize(),
    joint.worldToLocal(elbow.sub(rail)).sub(fore.position).normalize(),
  );

  // Offset the knuckles around the post so the palm centre, wrist
  // and forearm strap stay collinear even on different body builds.
  const center = socket(arm.a, arm.width, shieldGrip.radius);
  const across = normal
    .multiplyScalar(-center.y)
    .addScaledVector(rail, -center.x)
    .normalize();
  const hand = arm.grip(handle, shieldGrip.radius, across);
  mount(board, hand.addScaledVector(rail, shieldGrip.offset), handle, rail);
  const size = fit.arm * fit.height;
  band.scale.set(1, size, (1 + size) * 0.5);
}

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
  const band = shieldBand(parts.shield);
  batch(band);
  return (actor, s, t, m) => {
    const { arms, torso, head, fit } = actor.rig;
    const id = s.equipment.weapon?.id,
      shield = s.equipment.offhand?.id === "shield";
    for (const [key, g] of Object.entries(parts))
      g.visible = !m.busy && (key === id || (key === "shield" && shield));
    if (m.busy || (!id && !shield && m.guard < 0.001)) return;

    const weapon = wielded(s);
    const big = weapon.hands === 2;
    const thrust = !id || weapon.moves[m.style ?? s.style]?.[1] === "stab";
    const swing = stroke(m.swing, big, thrust);
    const { coil } = swing;
    const hit = pulse(m.hurt, 0.094, 0.147, 0.44);
    const guard = ease(0, 1, m.guard);
    const deflect = m.block ?? 10;
    const block = pulse(deflect, shield ? 0.15 : 0.174, 0.31, 0.65);
    const shove = pulse(deflect, 0.269, 0.306, 0.508);
    const brace = (m.incoming ?? 0) * (1 - block);
    const cover = block + 0.46 * brace;
    const counter = m.swing - deflect;
    const same = counter > 0.32 && counter < 0.93;
    const bind = same && !shield ? pulse(deflect, 0.181, 0.316, 0.633) : 0;
    const push = swing.push * (1 - bind);
    const follow = swing.follow * (1 - bind);
    const stride = actor.motion.blend;
    const shoulder = fit.shoulder;

    // Load the rear leg, open the sword shoulder and turn through
    // contact. Keep looking at the target as the shoulders rotate.
    const turn =
      guard *
        (-0.18 -
          (big ? 0.48 : 0.6) * coil +
          (big ? 0.574 : 0.87) * push +
          0.17 * follow) +
      0.13 * hit -
      (shield ? 0.29 : 0.12) * block;
    const lean =
      guard * (0.07 - 0.125 * coil + 0.265 * push + 0.046 * follow) -
      0.16 * hit -
      0.058 * block +
      0.094 * shove;
    torso.rotation.y += turn;
    torso.rotation.x += lean;
    torso.rotation.z += guard * ((thrust ? 0.03 : 0.107) * coil - 0.072 * push);
    head.rotation.y -= turn * 0.87;
    head.rotation.x += 0.42 * guard - lean * 0.68;
    head.rotation.z -= 0.17 * guard;
    plant(actor.rig, guard * (1 - stride), coil, push, block);

    const root = actor.root;
    root.updateWorldMatrix(true, false);
    const direction = (v) => v.transformDirection(root.matrixWorld);
    const spot = (p) =>
      root.localToWorld(V(p.x, p.y, p.z).multiplyScalar(fit.height));
    const rest = carry(actor, t, big, shield);
    const breath = 0.014 * sin(2.35 * t);
    const ready = big
      ? pose(-0.104, 1.192 + breath, 0.437, 1.047, 0.123)
      : pose(-shoulder - 0.124, 1.142 + breath, 0.416, 1.16, 0.094);
    let blade = blend(
      rest.blade,
      attackPath(ready, big, thrust, swing, shoulder),
      guard,
    );
    blade.y -= 0.047 * hit;
    blade.z -= 0.086 * hit;
    // At coincident impacts redirect the extended blade up into
    // the bind, then turn it aside as the elbows draw back.
    if (!shield) {
      const parry = big
        ? pose(0.024, 0.864, 0.566, 0.012, -1.21, 0.16)
        : pose(-0.228, 0.862, 0.519, 0.015, 1.154, 0.29);
      parry.y += (1 - fit.height) * 0.61;
      if (big) parry.pitch += Math.max(0, shoulder - 0.21) * 1.4;

      if (same) {
        const sweep = ease(0.078, 0.335, deflect);
        const intercept = pose(-0.112, 1.115, 0.54, 0.835, 0.08, 0.2);
        const redirect = blend(intercept, parry, sweep * (big ? 0.61 : 0.85));
        blade = blend(blade, redirect, bind);
      } else {
        parry.z += 0.054 * shove;
        parry.y -= 0.033 * shove;
        // If the next swing starts on the block tick, release the
        // guard early enough to lead into that attack.
        const release =
          Math.abs(counter) < 0.26 ? 1 - ease(0.124, 0.437, deflect) : 1;
        if (!big && thrust && Math.abs(counter) < 0.26) {
          blade.z += 0.14 * coil;
          blade.pitch += 0.3 * coil;
        }
        blade = blend(
          blade,
          parry,
          (block + 0.405 * brace * (1 - push)) * release,
        );
      }
    } else {
      blade.x -= 0.045 * cover * push + 0.243 * cover * follow;
      blade.yaw -= 0.27 * cover * follow;
      blade.z -= 0.089 * cover * push;
    }
    const { yaw, pitch, flare } = blade;
    const elevation = id ? pitch : 1.35 - 0.23 * push;
    const axis = direction(
      V(sin(yaw) * cos(elevation), sin(elevation), cos(yaw) * cos(elevation)),
    );
    const edge = direction(V(cos(yaw), 0, -sin(yaw)));
    // Model X spans the cutting edges. Turn the leading edge into the
    // descending diagonal, then unwind as the point comes back to guard.
    const roll = thrust
      ? 0
      : (0.12 * swing.arc +
          (big ? 0.3 : 0.43) *
            ease(0.456, 0.608, m.swing) *
            (1 - swing.settle)) *
        (1 - bind);
    edge.applyAxisAngle(axis, mix(1.38, Math.PI / 2 + roll, guard));
    const hand =
      (id || guard > 0) &&
      reach(
        arms[0],
        spot(blade),
        axis,
        id ? 0.027 : 0.006,
        flare,
        !!id,
        1 - guard,
      );
    if (id) mount(parts[id], hand, axis, edge);
    if (big) {
      reach(
        arms[1],
        hand.clone().addScaledVector(axis, -0.187),
        axis,
        0.027,
        flare * (thrust ? 0.47 : 0.85) + 0.38 * block * (1 - bind),
        true,
        1 - guard,
      );
    } else if (shield) {
      const protecting =
        cover + (1 - cover) * (s.style === "Defense" ? 0.28 : 0) * guard;
      carryShield(actor, parts.shield, band, rest.shield, {
        guard,
        protect: protecting,
        push,
        coil,
        hit,
        block,
        shove,
      });
    } else if (s.equipment.offhand?.id !== "torch") {
      // The empty hand still counter-swings, with a softer elbow and
      // less sideways lift than the unencumbered sprint.
      const arm = arms[1];
      if (id) {
        arm.joint.rotation.z *= 0.71;
        arm.joint.rotation.x *= 0.54;
        arm.fore.rotation.x *= 0.65;
      }
      if (!guard) return;
      // Lower the free hand back to the walking pose on disengage.
      const target = spot(
        pose(
          shoulder + 0.035 - 0.12 * block,
          1.14 + 0.08 * block + breath,
          0.36 - 0.108 * push,
          0,
          0,
        ),
      );
      const amount = ease(0, 0.86, guard);
      const high = arm.joint.quaternion.clone(),
        low = arm.fore.quaternion.clone();
      reach(arm, target, direction(V(0, 1, 0)), 0.006);
      if (amount < 1) {
        arm.joint.quaternion.slerp(high, 1 - amount);
        arm.fore.quaternion.slerp(low, 1 - amount);
        if (amount < 0.78) arm.relax();
      }
    }
  };
}
