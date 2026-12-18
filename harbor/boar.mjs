import {
  group,
  clamp,
  egg,
  cylinder,
  rod,
  line,
  profile,
  faces,
  shadow,
  batch,
  cos,
  sin,
  pi,
} from "./shapes.mjs";

// The snout points down local +Z. Each joint owns one batched mesh.
export function boar(parent, spec, variant) {
  const root = group(parent),
    roll = group(root, 0, 0.39),
    body = group(roll),
    head = group(body, 0, 0.151, 0.299);
  root.scale.setScalar(spec.size);
  const coat = spec.charge
    ? "#523933"
    : ["#885038", "#81503b", "#754834", "#a06340"][variant % 4];
  const dark = "#40282a",
    tip = "#23191b",
    highlight = spec.charge ? "#895d4a" : "#ae714d",
    ivory = "#fff0c5";
  const hide = group(body),
    face = group(head);
  const loft = (g, c, rings) => {
    profile(g, c, rings, 12).rotation.x = pi / 2;
  };
  loft(hide, coat, [
    [-0.555, 0.1, 0.128, 0, -0.035],
    [-0.458, 0.244, 0.233, 0, -0.06],
    [-0.24, 0.303, 0.284, 0, -0.072],
    [0.01, 0.31, 0.316, 0, -0.095],
    [0.223, 0.324, 0.336, 0, -0.143],
    [0.39, 0.235, 0.26, 0, -0.157],
    [0.47, 0.152, 0.157, 0, -0.14],
  ]);
  egg(hide, "#59352a", 0, -0.046, -0.036, 0.288, 0.178, 0.444, true);
  // Layered bristles swept towards the tail.
  for (let j = 0; j < 11; j++) {
    const z = 0.39 - 0.074 * j,
      h = 0.49 - 0.165 * (0.5 - 0.5 * cos(j * 0.35));
    for (let k = -1; k <= 1; k++) {
      const x = k * 0.078,
        y = h - Math.abs(k) * 0.022;
      const a = [x - 0.072, y - 0.074, z],
        b = [x + 0.072, y - 0.074, z],
        c = [x, y + 0.086 + 0.019 * sin(3 * j + k), z - 0.138],
        d = [x, y - 0.062, z + 0.127];
      faces(hide, j % 3 === 0 ? "#52302a" : dark, [a, b, c, b, d, c, d, a, c]);
    }
  }
  for (const k of [-1, 1]) {
    egg(hide, coat, 0.204 * k, 0.005, -0.32, 0.128, 0.218, 0.206, true);
    egg(hide, coat, 0.221 * k, 0.051, 0.216, 0.13, 0.247, 0.195, true);
    if (spec.charge) {
      for (let j = 0; j < 3; j++) {
        const x = k * (0.11 + 0.038 * j);
        rod(
          face,
          "#c98263",
          [x, 0.237 - 0.015 * j, 0.249 - 0.019 * j],
          [x + k * 0.047, 0.115, 0.306 - 0.019 * j],
          0.009,
          0.006,
          4,
        );
      }
    }
  }
  batch(hide);
  loft(face, coat, [
    [-0.047, 0.21, 0.22, 0, -0.075],
    [0.144, 0.269, 0.27, 0, -0.074],
    [0.281, 0.221, 0.215, 0, -0.021],
    [0.422, 0.156, 0.131, 0, 0.047],
    [0.564, 0.127, 0.102, 0, 0.055],
  ]);
  egg(face, "#56312a", 0, -0.143, 0.368, 0.153, 0.077, 0.19, true);
  egg(face, "#c47760", 0, -0.051, 0.559, 0.154, 0.102, 0.055, true);
  for (const k of [-1, 1]) {
    egg(face, tip, k * 0.064, -0.048, 0.606, 0.029, 0.043, 0.013, true);
    const a = [k * 0.082, 0.186, 0.15],
      b = [k * 0.231, 0.12, 0.159],
      c = [k * 0.314, 0.371, 0.052],
      d = [k * 0.155, 0.202, -0.023];
    faces(face, dark, [a, b, c, b, d, c, d, a, c]);
    faces(face, "#c87b64", [
      [k * 0.144, 0.196, 0.159],
      [k * 0.226, 0.161, 0.166],
      [k * 0.282, 0.322, 0.089],
    ]);
    egg(face, dark, k * 0.164, 0.088, 0.307, 0.067, 0.054, 0.039, true);
    egg(face, "#e39d51", k * 0.171, 0.083, 0.337, 0.037, 0.032, 0.02, true);
    egg(face, tip, k * 0.168, 0.083, 0.351, 0.021, 0.024, 0.013, true);
    egg(face, ivory, k * 0.164, 0.094, 0.361, 0.007);
    rod(
      face,
      dark,
      [k * 0.094, 0.106, 0.36],
      [k * 0.226, 0.171, 0.241],
      0.033,
      0.052,
      6,
    );
    egg(face, highlight, k * 0.162, -0.047, 0.248, 0.096, 0.106, 0.118);
    const tusk = spec.charge ? 0.26 : 0.135;
    line(
      face,
      ivory,
      [
        [k * 0.119, -0.15, 0.398],
        [k * 0.176, -0.114, 0.457],
        [k * 0.214, -0.055, 0.475],
        [k * 0.224, -0.02 + tusk * 0.32, 0.454],
        [k * 0.2, -0.02 + tusk, 0.412],
      ],
      0.046,
      0.004,
      9,
    );
  }
  batch(face);
  const feet = [];
  for (const a of [-1, 1])
    for (const b of [-1, 1]) {
      const leg = group(body, a * 0.186, -0.014, b * 0.304);
      profile(
        leg,
        coat,
        [
          [-0.28, 0.044, 0.054, 0, -0.018 * b],
          [-0.183, 0.072, 0.08, 0, -0.046 * b],
          [-0.05, 0.1, 0.112],
          [0.097, 0.088, 0.094],
        ],
        8,
      );
      cylinder(leg, dark, 0, -0.29, 0, 0.059, 0.102, 0.054, 8);
      for (const k of [-1, 1])
        egg(leg, tip, k * 0.027, -0.342, 0.025, 0.037, 0.04, 0.076);
      batch(leg);
      feet.push({ leg, sign: a * b });
    }
  const tail = group(body, 0, 0.094, -0.504);
  line(
    tail,
    dark,
    [
      [0, 0, 0],
      [0, 0.004, -0.124],
      [0.052, -0.103, -0.151],
      [0.007, -0.206, -0.132],
    ],
    0.025,
    0.014,
  );
  egg(tail, dark, 0.01, -0.196, -0.144, 0.038, 0.068, 0.041);
  batch(tail);
  shadow(root, 0, 0.019, 0, 1.38, 1.91);
  let phase = 0;
  return {
    root,
    pose(
      t,
      d,
      pace,
      bite,
      wind,
      hurt,
      dead,
      distance = 1.45,
      rebound = 0,
      through = 0,
    ) {
      phase += d * 8;
      const u = t + variant * 1.74;
      // Meet the guard, then either push through it or bounce off.
      // Only the visual rig moves. The target stays on its combat tile.
      const lunge = bite * (1 - rebound);
      body.position.set(
        0.021 * sin(phase) * pace + 0.047 * rebound,
        0.01 * sin(3 * u) + 0.032 * pace * Math.abs(sin(phase)) - 0.055 * wind,
        clamp(
          (distance - 0.518 + 0.24 * through) / spec.size - 0.943,
          0,
          0.71,
        ) *
          lunge -
          0.14 * rebound -
          0.134 * wind -
          0.075 * hurt,
      );
      body.rotation.x =
        0.092 * wind - 0.133 * lunge + 0.09 * hurt - 0.102 * rebound;
      head.rotation.set(
        0.28 +
          0.058 * sin(u * 3) +
          0.37 * wind -
          (0.647 - 0.45 * (spec.size - 1)) * lunge -
          0.38 * rebound -
          0.25 * hurt +
          0.22 * Math.max(0, sin(u * 1.46)) * (1 - pace) * (1 - bite),
        0.11 * sin(1.9 * u) * (1 - wind) + 0.48 * rebound,
        0.052 * sin(2.12 * u) - 0.245 * rebound,
      );
      for (const { leg, sign } of feet) {
        leg.rotation.x =
          0.52 * sign * pace * sin(phase) +
          0.21 * wind * sign -
          0.43 * lunge * Math.sign(leg.position.z) +
          0.27 * rebound * sign;
        leg.position.y =
          -0.014 +
          0.066 * pace * Math.max(0, cos(phase) * sign) +
          0.041 * wind * Math.max(0, sin(t * 17) * sign);
      }
      tail.rotation.y = 0.5 * sin(u * 4);
      roll.rotation.z = -1.49 * dead;
      roll.position.y = 0.39 - 0.119 * dead;
    },
  };
}
