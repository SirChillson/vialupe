import { Matrix4 } from "three";
import { V, sin, cos } from "../shapes.mjs";
import { section, sweep, finish, tint } from "./sculpt.mjs";

// Local +Z runs up the handle towards the index finger. The back of
// the hand stays on the outside of the shaft, thumb closing opposite.
function fist(g, a, skin, center, radius, width) {
  const tilt = center.z;
  const r = radius + 0.019 * width;
  const x = center.x + a * r,
    y = center.y;
  section(
    g,
    skin,
    [
      [y - 0.025, 0.016 * width, 0.058 * width, x, tilt],
      [y + 0.014, 0.022 * width, 0.078 * width, x, tilt],
      [y + 0.056, 0.034 * width, 0.069 * width, x * 0.78, tilt * 0.68],
      [-0.012, 0.045 * width, 0.052 * width, 0, tilt * 0.24],
      [0.018, 0.039 * width, 0.039 * width, 0],
    ],
    10,
  );
  for (let i = 0; i < 4; i++) {
    const z = tilt + (0.056 - 0.037 * i) * width;
    const d = (i === 3 ? 0.016 : 0.019) * width;
    const loop = [0.47, 0, -0.57, -1.24, -1.88, -2.54, -3.05, -3.28 + i * 0.09];
    sweep(
      g,
      skin,
      loop.map((angle, j) => {
        const size = j === 7 ? 0.67 : j === 0 ? 1.23 : 1;
        return [
          center.x + a * r * cos(angle),
          y + r * sin(angle),
          z - (0.004 * j) / 7,
          d * size,
          d * size,
          j > 5 ? 0.83 : 1,
        ];
      }),
      8,
    );
  }
  sweep(
    g,
    tint(skin, 1.025),
    [
      [0.006 * a, -0.024, 0.026 * width, 0.03 * width, 0.034 * width],
      [
        center.x * 0.72,
        y + r + 0.012,
        tilt + 0.046 * width,
        0.03 * width,
        0.031 * width,
      ],
      [
        center.x - a * 0.56 * r,
        y + r,
        tilt + 0.062 * width,
        0.026 * width,
        0.026 * width,
      ],
      [
        center.x - a * (r + 0.016),
        y + 0.61 * r,
        tilt + 0.058 * width,
        0.023 * width,
        0.023 * width,
      ],
      [
        center.x - a * (r + 0.029),
        y + 0.005,
        tilt + 0.032 * width,
        0.021 * width,
        0.021 * width,
      ],
      [
        center.x - a * (r + 0.027),
        y - 0.006,
        tilt + 0.021 * width,
        0.014 * width,
        0.015 * width,
      ],
    ],
    8,
  );
}

// Sword hilts sit diagonally across the palm with the heel closer to
// the pommel. Tools and shield handles keep the square power grip.
export function socket(a, width, radius, blade = false) {
  return blade
    ? V(-a * (radius + 0.006), -0.092 * width, 0.056 * width)
    : V(-a * (radius + 0.006), -0.105 * width - radius * 0.33, 0);
}

// A prop supplies its world-space axis and physical radius. Compensate for
// non-uniform torso/arm scaling so the hole stays round on every build.
export function grasp(wrist, palm, a, skin, fit) {
  const width = 0.83 + 0.19 * fit.arm;
  const poses = new Map();
  let active;
  function relax() {
    if (active) active.visible = false;
    active = null;
    palm.visible = true;
  }
  function grip(axis, radius, across, blade = false) {
    relax();
    const center = socket(a, width, radius, blade);
    const key = blade ? -radius : radius;
    if (!poses.has(key)) {
      const hand = finish(wrist, "Grip", (g) =>
        fist(g, a, skin, center, radius, width),
      );
      hand.matrixAutoUpdate = false;
      poses.set(key, hand);
    }
    active = poses.get(key);
    active.visible = true;
    palm.visible = false;
    wrist.rotation.set(0, 0, 0);
    wrist.updateWorldMatrix(true, false);
    const pivot = V().setFromMatrixPosition(wrist.matrixWorld);
    const z = axis.clone().normalize();
    const x =
      across?.clone() ?? V(1, 0, 0).transformDirection(wrist.matrixWorld);
    if (Math.abs(x.dot(z)) > 0.98)
      x.copy(V(0, 1, 0).transformDirection(wrist.matrixWorld));
    const y = V().crossVectors(z, x).normalize();
    x.crossVectors(y, z);
    const pose = new Matrix4().makeBasis(x, y, z).setPosition(pivot);
    active.matrix.copy(wrist.matrixWorld).invert().multiply(pose);
    active.matrixWorldNeedsUpdate = true;
    return center.applyMatrix4(pose);
  }
  return { grip, relax, width };
}
