import { anglePose } from "./characters/angling.mjs";
import { group, shadow, batch, V } from "./shapes.mjs";
import { describe } from "./characters/catalog.mjs";
import { finish } from "./characters/sculpt.mjs";
import { expressionRig } from "./characters/expression.mjs";
import { portrait } from "./characters/portrait.mjs";
import { hairpiece } from "./characters/hair.mjs";
import { arm, leg } from "./characters/limbs.mjs";
import { hem } from "./characters/drapery.mjs";
import { dress } from "./characters/clothes.mjs";
import { animator } from "./characters/motion.mjs";
export { palettes, options, initial } from "./characters/catalog.mjs";

// Player, preview and residents all use this rig. Attach props to sockets;
// keep geometry builders independent of the scene and simulation.
export function citizen(
  parent,
  input = {},
  { ground = true, motion = {} } = {},
) {
  const data = describe(input),
    { fit } = data;
  const root = group(parent),
    model = group(root),
    pelvis = group(model),
    torso = group(pelvis);
  model.scale.setScalar(fit.height);

  torso.scale.y = fit.torso;
  const head = group(torso, -0.014, 0.626 + fit.neck + 0.148 * fit.head, 0.031);
  head.scale.y = fit.cranium;
  const eyes = group(head);
  eyes.name = "Lids";
  head.name = "Head";
  head.userData.unit = fit.head * 0.001;
  const mask = finish(head, "Expression", (moving) => {
    finish(head, "Portrait", (g) => {
      portrait(g, data, eyes, moving);
      hairpiece(g, data);
    });
  });
  const face = expressionRig(head, eyes, mask, data);
  batch(eyes);
  const tail = dress(torso, data),
    drape = hem(pelvis, data);
  const arms = [-1, 1].map((a) => arm(torso, a, data));
  const legs = [-1, 1].map((a) => leg(pelvis, a, data));

  if (ground) shadow(root, 0, 0.018, 0, 1.032, 0.559);
  const animate = animator(
    { pelvis, torso, head, eyes, arms, legs, drape, tail, fit },
    motion,
  );
  animate(0, 0);
  return {
    root,
    face,
    motion,
    rig: { arms, legs, drape, torso, head, pelvis, fit },
    animate(...args) {
      for (const arm of arms) arm.relax();
      animate(...args);
    },
    angle(m) {
      anglePose({ arms, torso, head }, m);
    },
    grip(side, axis, radius) {
      return arms[side === "left" ? 1 : 0].grip(axis, radius);
    },
    carryTorch(t, axis = V(0, 1, 0)) {
      const { joint, fore } = arms[1];
      joint.rotation.set(-0.37 + 0.025 * Math.sin(t * 3.12), -0.23, 0.44);
      fore.rotation.set(-1.72 + 0.032 * Math.cos(t * 2.71), 0.07, 0.05);
      return arms[1].grip(axis, 0.043);
    },
    reachForward(amount) {
      for (const { a, joint, fore, wrist } of arms) {
        joint.rotation.x = -0.5 * amount;
        joint.rotation.z = a * (0.12 - 0.36 * amount);
        fore.rotation.x = -0.32 - 0.87 * amount;
        wrist.rotation.z = a * 1.3 * amount;
      }
    },
    coverEars(amount) {
      // Aim each segment in parent space. Fold the elbow forward and
      // bring the fingertips up beside the ears.
      for (const { a, joint, fore, wrist } of arms) {
        const down = V(0, -1, 0),
          rotation = joint.quaternion.clone();
        const upper = rotation
          .clone()
          .setFromUnitVectors(down, V(0.165 * a, -0.022, 0.27).normalize());
        const lower = rotation
          .clone()
          .setFromUnitVectors(down, V(-0.174 * a, 0.174, -0.173).normalize());
        const hand = rotation
          .clone()
          .setFromUnitVectors(down, V(-0.29 * a, 0.87, -0.36).normalize());
        joint.quaternion.slerp(upper, amount);
        fore.quaternion.slerp(upper.invert().multiply(lower), amount);
        wrist.quaternion.slerp(lower.invert().multiply(hand), amount);
      }
    },
    height:
      fit.height *
      (0.92 + torso.scale.y * (head.position.y + fit.head * 0.239)),
    sockets: {
      head,
      torso,
      pelvis,
      rightHand: arms[0].wrist,
      leftHand: arms[1].wrist,
      rightFoot: legs[0].foot,
      leftFoot: legs[1].foot,
    },
  };
}
