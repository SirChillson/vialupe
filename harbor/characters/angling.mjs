import { clamp, sin, pi } from "../shapes.mjs";

function ease(f, a, b) {
  const t = clamp((f - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

// One continuous cast per work cycle. The simulation owns its duration,
// cost and reward. Every pose returns to the same ready position at f=1.
export function castMotion(tool, f, t, hooked = true) {
  const ramp = (a, b) => ease(f, a, b);
  const pulse = (a, b, c, d) => ramp(a, b) * (1 - ramp(c, d));
  const windup = pulse(0, 0.102, 0.105, 0.196);
  const cast = pulse(0.096, 0.214, 0.235, 0.385);
  const flight = clamp((f - 0.17) / 0.192, 0, 1);
  // Empty casts get a nibble and a light retrieve, without a hard hook set.
  const bite =
    (hooked ? 1 : 0) * pulse(0.596, 0.631, 0.636, 0.67) +
    0.45 * pulse(0.51, 0.532, 0.54, 0.56);
  const strike = (hooked ? 1 : 0.26) * pulse(0.627, 0.702, 0.718, 0.829);
  const haul = ramp(0.713, 0.966);
  const lift = pulse(0.782, 0.909, 0.921, 1);
  const out = ramp(0.175, 0.356) * (1 - haul);
  const ready = 1 - ramp(0, 0.14) + ramp(0.903, 1);
  const breath = 0.029 * sin(t * 3.44);
  const net = tool === "net",
    rod = tool === "rod";
  const pull = sin(pi * haul);
  const lean =
    0.105 +
    0.164 * cast +
    0.076 * out -
    0.084 * windup -
    0.155 * strike -
    0.09 * lift +
    breath * 0.42;
  const turn =
    (net ? 0.52 : 0.245) * (windup - cast * 0.84) + 0.23 * strike - 0.21 * pull;
  // Shoulder pitch, elbow flexion, inward aim and side clearance.
  const right = rod
    ? [
        0.54 + 0.37 * windup + 0.47 * cast + 0.23 * out + 0.2 * strike,
        0.77 + 0.84 * windup - 0.33 * cast + 0.57 * strike + 0.28 * lift,
        0.22,
        0.13,
      ]
    : [
        0.29 -
          0.54 * windup +
          0.91 * cast +
          0.48 * out -
          0.32 * strike +
          0.52 * pull,
        1.04 +
          0.15 * windup -
          0.72 * cast -
          0.47 * out +
          0.96 * strike +
          0.62 * lift,
        0.32 + 0.35 * cast - 0.49 * windup,
        0.16 + (net ? 0.57 : 0.27) * windup,
      ];
  const left = rod
    ? [
        0.36 + 0.34 * out + 0.21 * cast - 0.32 * strike,
        0.96 - 0.45 * out + 0.82 * strike + 0.41 * pull,
        -0.56,
        0.085,
      ]
    : [
        0.32 + 0.33 * windup + 0.48 * cast + 0.44 * strike - 0.19 * pull,
        0.95 - 0.4 * cast + 0.52 * pull + 0.16 * lift,
        -0.34 - 0.21 * strike,
        0.15,
      ];
  return {
    right,
    left,
    lean,
    turn,
    breath,
    out,
    ready,
    windup,
    cast,
    bite,
    strike,
    lift,
    flight,
    haul,
    pull,
    pitch:
      0.71 +
      0.96 * windup -
      0.52 * cast -
      0.35 * out -
      0.14 * bite +
      0.48 * strike +
      0.17 * lift +
      breath,
  };
}

export function anglePose({ arms, torso, head }, m) {
  torso.rotation.set(
    m.lean,
    m.turn,
    -0.046 - 0.094 * m.windup + 0.057 * m.strike,
  );
  head.rotation.set(
    0.32 - m.lean * 0.63 + 0.1 * m.lift - 0.16 * m.windup,
    -m.turn * 0.81,
    0.034,
  );
  for (const arm of arms) {
    const [pitch, flex, aim, spread] = arm.a < 0 ? m.right : m.left;
    arm.joint.rotation.set(-pitch + m.breath, aim, spread * arm.a);
    arm.fore.rotation.set(-flex, aim * 0.38, -arm.a * 0.046);
  }
}
