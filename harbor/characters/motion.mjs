import { sin, cos, pi, tau, clamp } from "../shapes.mjs";
import {
  thighLength as A,
  shinLength as B,
  ankleHeight as H,
} from "./limbs.mjs";

export { WALK, RUN } from "../travel.mjs";
const WALK_STRIDE = 1.483,
  RUN_STRIDE = 2.686;
const STRIDE_RESPONSE = 10;
const WALK_SUPPORT = 0.586,
  RUN_SUPPORT = 0.305;
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x);
const unit = (x) => clamp(x, 0, 1);
const arc = (t, a, b) => ease(unit((t - a) / (b - a)));
const supportDistance = (run) =>
  mix(WALK_SUPPORT * WALK_STRIDE, RUN_SUPPORT * RUN_STRIDE, run);
// One cycle per pair of steps. The stance foot moves one local metre
// backwards for every metre of forward travel, rolling about heel and toe.
export function footTarget(p, run, length) {
  // Blend distances, not the duration of stance. Otherwise the longer
  // running stride pulls the support ankle too far behind the hip mid-blend.
  const off = supportDistance(run);
  const stance = off / length;
  const reach = mix(0.341, 0.309, run);

  const toeAngle = mix(0.75, 0.637, run),
    heelAngle = mix(-0.199, -0.079, run);
  // Start the roll after ~55 cm, up to 2.4% of a cycle earlier while
  // changing pace to keep a soft bend in the supporting knee.
  const pushAt = 0.551 / length - 0.096 * run * (1 - run);
  const toeRate = 8 * run;
  let roll, z, y;
  if (p < stance) {
    const t = p / stance;
    const u = unit((p - pushAt) / (stance - pushAt));
    roll =
      heelAngle * (1 - arc(t, 0, 0.182)) +
      toeAngle * ease(u) -
      toeRate * (stance - pushAt) * u * u * (1 - u);
    const pivot = roll > 0 ? 0.218 : -0.084;
    y = H * cos(roll) + pivot * sin(roll);
    z = reach - p * length + pivot * (1 - cos(roll)) + H * sin(roll);
  } else {
    const t = (p - stance) / (1 - stance);
    const a = reach - off + 0.218 * (1 - cos(toeAngle)) + H * sin(toeAngle);
    const b = reach - 0.084 * (1 - cos(heelAngle)) + H * sin(heelAngle);
    const slope = length * (1 - stance);
    // Hermite swing carries the same velocity across takeoff and touchdown.
    z = mix(a, b, ease(t)) - slope * t * (t - 1) * (2 * t - 1);
    // Tuck the foot under the body on recovery and rein in its forward
    // reach just before landing. The window has zero slope at both ends.
    const window = (t * (1 - t)) ** 2;
    const tuck = 4.15 * (2 * t - 1) + 0.38;
    const landing = 23 * t ** 14;
    z -= run * window * (tuck + landing);
    const y0 = H * cos(toeAngle) + 0.218 * sin(toeAngle);
    const y1 = H * cos(heelAngle) - 0.084 * sin(heelAngle);
    y =
      mix(y0, y1, ease(t)) +
      mix(0.041, 0.237, run) * sin(pi * t) ** 2 * (1.33 - 0.97 * t) +
      run * 0.078 * sin(pi * unit((t - 0.625) / 0.375)) ** 2;
    roll = toeAngle + mix(0.044, 0.59, run) * sin(pi * unit(t * 1.81)) ** 2;
    roll = mix(roll, heelAngle, arc(t, 0.21, 0.884));
    // Carry the velocity of rotation about the toe into all three
    // components of the free ankle, then ease it out in early flight.
    const carry = toeRate * (1 - stance) * t * (1 - t) ** 8;
    roll += carry;
    y += carry * (0.218 * cos(toeAngle) - H * sin(toeAngle));
    z += carry * y0;
  }
  return { z, y, roll };
}
export function solveLeg(vertical, forward) {
  const distance = clamp(Math.hypot(vertical, forward), 0.08, A + B - 0.00001);
  const angle = Math.acos(
    clamp((distance * distance + A * A - B * B) / (2 * distance * A), -1, 1),
  );
  const knee = Math.acos(
    clamp((distance * distance - A * A - B * B) / (2 * A * B), -1, 1),
  );
  const hip = -Math.atan2(forward, vertical) - angle;
  return { hip, knee, ankle: -hip - knee };
}
export function animator(
  { pelvis, torso, head, eyes, tail, arms, legs, drape, fit },
  state,
) {
  const eyeSize = head.userData.unit;
  let { phase = 0.18, blend = 0, run = 0, raise = 0 } = state;
  return function animate(t, dt, distance = 0, sprint = false, greet = false) {
    const blink = (t + 0.28 * sin(t * 1.47) + 15.6) % 3.9;
    eyes.userData.blink =
      1 - 0.97 * arc(blink, 1.72, 1.8) * (1 - arc(blink, 1.81, 1.939));
    eyes.scale.y =
      eyeSize * (eyes.userData.aperture ?? 1) * eyes.userData.blink;
    const { look = 0, turn = 0, manner = 0 } = state;
    const speed = dt > 0 ? distance / dt : 0;
    const response = 1 - Math.exp(-dt * (speed > 0.01 ? 14 : 11));
    blend += (unit(speed / 0.84) - blend) * response;
    const previousStride = mix(WALK_STRIDE, RUN_STRIDE, run);
    run += (Number(sprint) - run) * (1 - Math.exp(-STRIDE_RESPONSE * dt));
    raise += (Number(greet) - raise) * (1 - Math.exp(-dt * 8));
    const stride = mix(WALK_STRIDE, RUN_STRIDE, run);
    // Integrate reciprocal stride over the frame's exponential transition.
    // Using just the end-of-frame length changes phase with frame rate.
    const targetStride = sprint ? RUN_STRIDE : WALK_STRIDE;
    const cycles =
      (distance +
        (speed * Math.log(stride / previousStride)) / STRIDE_RESPONSE) /
      targetStride;
    const pivot = Math.abs(turn) * (1 - blend);
    phase = (phase + cycles / fit.height + pivot * dt * 1.24) % 1;
    const m = blend,
      r = run * m,
      idle = 1 - m,
      cycle = phase * tau,
      breath = sin(t * 2.2),
      weight = sin(cycle - 0.162);
    // Phase zero is right heel contact. Running shortens stance, so the
    // knees pass each other earlier. Advance the shoulders and arms by
    // the shift in mid-stance, keeping their peak between knee and foot.
    const armCycle =
      cycle + pi * (WALK_SUPPORT - supportDistance(run) / stride);
    const swing = cos(armCycle + 0.065),
      tilt = mix(0.078, 0.113, run) * swing * m;
    const sway =
      mix(0.029, 0.014, run) * weight * m +
      idle * (0.011 + 0.004 * sin(t * 1.17));
    // One rise and fall per step, independent of either ankle. Clamping
    // the entire body to the swinging leg produced a second dip at landing.
    const height = mix(
      0.918 + 0.0028 * breath,
      mix(
        0.875 - 0.025 * cos(2 * cycle - 0.37),
        0.855 - 0.027 * cos(2 * cycle - 1.41),
        run,
      ),
      m,
    );

    for (const leg of legs) {
      const { a } = leg;
      const p = (phase + (a === 1 ? 0.5 : 0)) % 1,
        foot = footTarget(p, run, stride);
      const fore = mix(0.032 * a, foot.z, m) + sin(tilt) * leg.hip.position.x;
      const up = mix(H, foot.y, m) + 0.081 * pivot * Math.max(0, a * weight);
      const lateral =
        -sway + a * (idle * (0.045 + fit.arm * 0.058) - m * 0.014);
      const down = height - up;
      const pose = solveLeg(Math.hypot(down, lateral), fore);
      const { hip, knee, foot: ankle } = leg;
      hip.rotation.order = "ZXY";
      hip.rotation.set(pose.hip, 0, Math.atan2(lateral, down));
      knee.rotation.x = pose.knee;
      ankle.rotation.set(
        pose.ankle + foot.roll * m,
        a * (0.069 + 0.355 * idle) - tilt,
        -hip.rotation.z,
      );
    }
    pelvis.position.set(sway, height, 0);
    pelvis.rotation.y = tilt;
    torso.rotation.set(
      0.015 + 0.061 * m + 0.146 * r + 0.008 * breath * idle,
      -tilt * 2.06 - 0.041 * idle + 0.017 * sin(t * 1.04),
      -0.022 * weight * m - 0.012 * idle,
    );
    head.rotation.set(
      -0.036 -
        0.131 * idle -
        0.061 * m -
        0.109 * r +
        0.016 * cos(t * 1.94) * idle,
      tilt * 0.945 + 0.076 * idle * sin(t * 0.8) - 0.094 * idle,
      0.201 * idle + 0.017 * weight * m,
    );
    if (state.manner !== undefined) {
      const shift = sin(t * 1.27 + manner * 3) * idle;
      torso.rotation.x += 0.026 * manner * m;
      torso.rotation.y += 0.25 * look - 0.032 * weight * m;
      torso.rotation.z -= 0.103 * turn * m + 0.027 * shift;
      head.rotation.y +=
        0.77 * look + 0.117 * sin(t * 1.35 + manner) * m + 0.13 * shift;
      head.rotation.x += 0.029 * sin(2 * cycle + 0.7) * m + 0.047 * shift;
      head.rotation.z += 0.049 * turn - 0.12 * idle + 0.025 * manner;
    }
    tail(t, m, r, cycle, weight);
    for (const { a, joint, fore, wrist } of arms) {
      const pass = a * cos(armCycle);
      const amplitude = 0.38 * m + 0.264 * r;
      const width = fit.arm > 1.3 ? 0.39 : fit.arm < 0.75 ? 0.263 : 0.307;
      joint.rotation.set(
        0.162 + 0.023 * m + 0.316 * r - pass * amplitude,
        a * (-0.092 - 0.13 * r),
        a * (width + 0.02 * idle * breath - 0.026 * pass * m),
      );
      fore.rotation.set(
        -0.324 -
          0.206 * m -
          0.801 * r -
          0.149 * pass * m +
          0.026 * breath * idle,
        0,
        -a * (0.04 + 0.116 * idle),
      );
      wrist.rotation.set(
        0.037 + 0.055 * m * pass,
        a * 0.318,
        -a * (0.057 + 0.018 * breath),
      );
      if (state.manner !== undefined) {
        joint.rotation.x -=
          m * (0.048 * manner * pass + 0.046 * a * sin(armCycle - 0.13));
        joint.rotation.z += a * (0.043 * weight * m + 0.036 * manner);
        fore.rotation.x +=
          m * (0.105 * manner + 0.114 * a * sin(armCycle - 0.37));
        wrist.rotation.z += 0.12 * weight * m;
      }
      if (a === -1 && raise > 0.001) {
        joint.rotation.z = mix(joint.rotation.z, -1.1, raise);
        joint.rotation.x = mix(joint.rotation.x, -0.42, raise);
        fore.rotation.z = mix(
          fore.rotation.z,
          -1.42 + 0.21 * sin(t * 9),
          raise,
        );
      }
    }
    Object.assign(state, { phase, armCycle, blend, run, raise });
    drape(-legs[0].hip.rotation.x, -legs[1].hip.rotation.x);
  };
}
