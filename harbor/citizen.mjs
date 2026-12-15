import { group, shadow, batch } from "./shapes.mjs";
import { describe } from "./characters/catalog.mjs";
import { finish } from "./characters/sculpt.mjs";
import { portrait } from "./characters/portrait.mjs";
import { hairpiece } from "./characters/hair.mjs";
import { arm, leg } from "./characters/limbs.mjs";
import { dress, hem } from "./characters/clothes.mjs";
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
  const head = group(torso, 0, 0.626 + fit.neck + 0.148 * fit.head, 0.019);
  const eyes = group(head);
  finish(head, "Portrait", (g) => {
    portrait(g, data, eyes);
    hairpiece(g, data);
  });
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
    animate,
    height: fit.height * (0.92 + head.position.y + fit.head * 0.223),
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
