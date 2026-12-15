import { sin, cos, pi, tau, clamp } from "../shapes.mjs";
import {
  thighLength as A,
  shinLength as B,
  ankleHeight as H,
} from "./limbs.mjs";

export const WALK = 1.64,
  RUN = 3.92;
const mix = (a, b, t) => a + (b - a) * t;
const ease = (x) => x * x * (3 - 2 * x);
const unit = (x) => clamp(x, 0, 1);
const arc = (t, a, b) => ease(unit((t - a) / (b - a)));
// One cycle per pair of steps. The stance foot moves one local metre
// backwards for every metre of forward travel, rolling about heel and toe.
export function footTarget(p, run, length) {
  const stance = mix(0.586, 0.338, run);
  const reach = mix(0.341, 0.309, run);
  const off = length * stance;
  const toeAngle = mix(0.75, 1.06, run),
    heelAngle = mix(-0.199, -0.079, run);
  let roll, z, y;
  if (p < stance) {
    const t = p / stance;
    roll = heelAngle * (1 - arc(t, 0, 0.182)) + toeAngle * arc(t, 0.635, 1);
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
    const y0 = H * cos(toeAngle) + 0.218 * sin(toeAngle);
    const y1 = H * cos(heelAngle) - 0.084 * sin(heelAngle);
    y =
      mix(y0, y1, ease(t)) +
      mix(0.041, 0.237, run) * sin(pi * t) ** 2 * (1.33 - 0.97 * t);
    roll = toeAngle + mix(0.044, 0.387, run) * sin(pi * unit(t * 1.81)) ** 2;
    roll = mix(roll, heelAngle, arc(t, 0.21, 0.884));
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
  const eyeSize = eyes.scale.y;
  let { phase = 0.18, blend = 0, run = 0, raise = 0 } = state;
  return function animate(t, dt, distance = 0, sprint = false, greet = false) {
    const blink = (t + 0.28 * sin(t * 1.47) + 15.6) % 3.9;
    eyes.scale.y =
      eyeSize *
      (1 - 0.97 * arc(blink, 1.72, 1.8) * (1 - arc(blink, 1.81, 1.939)));
    const speed = dt > 0 ? distance / dt : 0;
    const response = 1 - Math.exp(-dt * (speed > 0.01 ? 14 : 11));
    blend += (unit(speed / 0.84) - blend) * response;
    run += (Number(sprint) - run) * (1 - Math.exp(-10 * dt));
    raise += (Number(greet) - raise) * (1 - Math.exp(-dt * 8));
    const stride = mix(1.483, 2.686, run),
      scale = fit.height;
    phase = (phase + distance / (stride * scale)) % 1;
    const m = blend,
      r = run * m,
      idle = 1 - m,
      cycle = phase * tau,
      breath = sin(t * 2.2),
      weight = sin(cycle - 0.162);
    const swing = cos(cycle - 0.21),
      tilt = mix(0.078, 0.113, run) * swing * m;
    const sway =
      mix(0.029, 0.014, run) * weight * m +
      idle * (0.011 + 0.004 * sin(t * 1.17));
    let height = mix(
      0.918 + 0.0028 * breath,
      0.875 - 0.025 * cos(2 * cycle - 0.37),
      m,
    );
    height += r * (0.018 - 0.048 * cos(2 * cycle - 1.93));
    for (const leg of legs) {
      const { a } = leg;
      const p = (phase + (a === 1 ? 0.5 : 0)) % 1,
        foot = footTarget(p, run, stride);
      const fore = mix(0.052 * a, foot.z, m) + sin(tilt) * leg.hip.position.x;
      const up = mix(H, foot.y, m);
      leg.target = { fore, up, pitch: foot.roll * m };
      // At full extension lower the pelvis, rather than pop the knee.
      height = Math.min(
        height,
        up + Math.sqrt(Math.max(0.08, (A + B - 0.003) ** 2 - fore * fore)),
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
      -0.036 - 0.061 * m - 0.109 * r + 0.016 * cos(t * 1.94) * idle,
      tilt * 0.945 + 0.104 * idle * sin(t * 0.8),
      -0.045 * idle + 0.017 * weight * m,
    );
    tail.rotation.x =
      0.068 +
      0.159 * m +
      0.241 * r +
      0.044 * sin(t * 3.2 + cycle) * (0.45 + 0.55 * m);
    tail.rotation.z = 0.044 * weight * m;
    for (const { a, joint, fore, wrist } of arms) {
      const pass = a * cos(cycle - 0.3);
      const amplitude = 0.38 * m + 0.264 * r;
      const width = fit.arm > 1.3 ? 0.242 : 0.194;
      joint.rotation.set(
        0.111 + 0.073 * m + 0.316 * r - pass * amplitude,
        a * (-0.092 - 0.13 * r),
        a * (width + 0.02 * idle * breath - 0.026 * pass * m),
      );
      fore.rotation.set(
        -0.247 -
          0.206 * m -
          0.801 * r -
          0.149 * pass * m +
          0.026 * breath * idle,
        0,
        -a * 0.035,
      );
      wrist.rotation.set(
        0.037 + 0.055 * m * pass,
        a * 0.13,
        -a * (0.057 + 0.018 * breath),
      );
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
    for (const { a, hip, knee, foot, target } of legs) {
      const { fore, up, pitch } = target;
      const lateral = -sway + a * (idle * 0.064 - m * 0.014);
      const down = height - up;
      const pose = solveLeg(Math.hypot(down, lateral), fore);
      hip.rotation.order = "ZXY";
      hip.rotation.set(pose.hip, 0, Math.atan2(lateral, down));
      knee.rotation.x = pose.knee;
      foot.rotation.set(
        pose.ankle + pitch,
        a * (0.069 + 0.122 * idle) - tilt,
        -hip.rotation.z,
      );
    }
    Object.assign(state, { phase, blend, run, raise });
    drape(-legs[0].hip.rotation.x, -legs[1].hip.rotation.x);
  };
}
