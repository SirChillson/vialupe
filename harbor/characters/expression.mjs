import { clamp } from "../shapes.mjs";

// Brow offsets and lip corners are in sculpt millimetres. Eye aperture
// multiplies the normal blink. Positive bias raises one side of the face.
function pose(inner, outer, bias, eyes, smile, crook = 0) {
  return { inner, outer, bias, eyes, smile, crook };
}
// Append only. The creator persists the index. Slot zero keeps the
// original courier's crooked smile for older saves.
const looks = {
  Wry: pose(-1, 0, 6, 1, 9, 12),
  Calm: pose(5, -6, 0, 1, 0),
  Warm: pose(10, 1, 1, 0.84, 23, 1),
  Stern: pose(-10, 8, 0, 0.75, -10),
  Curious: pose(14, 6, 10, 1.21, 3, 3),
  Weary: pose(13, -13, -2, 0.64, -13, -2),
};
export const expressions = Object.keys(looks);

export const moods = {
  smile: looks.Warm,
  wary: pose(2, 2, -10, 0.88, -6, 3),
  dry: pose(-2, -2, 12, 0.73, 1, 8),
  down: pose(16, -10, 0, 0.8, -17),
  quiet: pose(4, -6, -3, 0.77, -3),
  shout: pose(-7, 10, 0, 1.19, -4),
  startled: pose(20, 10, 1, 1.35, -4),
  stern: looks.Stern,
  curious: looks.Curious,
};

function blend(from, to, t) {
  const value = {};
  for (const key in from) value[key] = from[key] + (to[key] - from[key]) * t;
  return value;
}

// One actor owns these buffers. Both cameras see the same performance.
// Always deform from the authored contour, even when a line is skipped.
export function expressionRig(head, eyes, mask, data) {
  const { look, features } = data;
  const rest = looks[expressions[look.expression]];
  const pos = mask.children[0].geometry.attributes.position;
  const base = pos.array.slice();
  const unit = head.userData.unit;
  const width = eyes.scale.x;
  const span = mask.userData.span;
  // Only speakers need jaw weights. Move the chin, beard and stubble
  // together without uploading the whole head for a change of mood.
  const jaw =
    head.getObjectByName("Portrait").children[0].geometry.attributes.position;
  let jawPoints,
    lastOpen = 0;
  function articulate(open) {
    if (lastOpen === open) return;
    lastOpen = open;
    if (!jawPoints) {
      jawPoints = [];
      for (let i = 0; i < jaw.count; i++) {
        const y = jaw.getY(i),
          z = jaw.getZ(i);
        const weight =
          clamp((-y / unit - 88) / 26, 0, 1) *
          clamp((z / unit + 12) / 98, 0, 1);
        if (weight) jawPoints.push({ i, y, z, weight });
      }
    }
    for (const { i, y, z, weight } of jawPoints)
      jaw.setXYZ(
        i,
        jaw.getX(i),
        y - unit * weight * open * 14,
        z - unit * weight * open * 1.5,
      );
    jaw.needsUpdate = true;
  }
  let current, lastRound, lastAccent;
  function draw(value, open = 0, round = 0, accent = 0) {
    if (
      current === value &&
      lastOpen === open &&
      lastRound === round &&
      lastAccent === accent
    )
      return;
    current = value;
    lastRound = round;
    lastAccent = accent;
    articulate(open);
    eyes.scale.y = unit * value.eyes * (eyes.userData.blink ?? 1);
    eyes.userData.aperture = value.eyes;
    for (let i = 0; i < pos.count; i++) {
      const x = base[3 * i],
        y = base[3 * i + 1],
        z = base[3 * i + 2];
      const r = Math.abs(x) / width,
        side = Math.sign(x);
      if (y > 0) {
        const u = clamp((r - 24) / 69, 0, 1);
        const lift =
          value.inner * (1 - u) +
          value.outer * u +
          side * value.bias +
          accent * (side > 0 ? 1 : 0.55);
        pos.setXYZ(i, x, y + lift * unit, z + unit * lift * 0.14);
      } else {
        const u = Math.min(1, r / (67 * span));
        const corner =
          (value.smile + side * value.crook + features.smile * 2) * u ** 1.55;
        const center = 1 - u * u;
        const tooth = Math.abs(y / unit + 96) < 0.001;
        const drop = tooth
          ? Math.min(5, open * 8) * center - 1
          : y / unit < -97
            ? open * (3 + 21 * center)
            : 0;
        pos.setXYZ(
          i,
          x * (1 - round * 0.24),
          y + unit * (corner - drop),
          z +
            unit *
              (round * (3 + 9 * u) +
                Math.abs(corner) * 0.07 -
                1.5 * open * center),
        );
      }
    }
    pos.needsUpdate = true;
  }
  draw(rest);
  return {
    get rest() {
      return expressions[look.expression];
    },
    get aperture() {
      return current.eyes;
    },
    reset() {
      draw(rest);
    },
    // A scene can scrub this directly with its own elapsed time.
    react(mood, amount) {
      if (amount <= 0 || !Object.hasOwn(moods, mood)) {
        this.reset();
        return;
      }
      draw(amount >= 1 ? moods[mood] : blend(rest, moods[mood], amount));
    },
    // Start each line at the previous affect. Speech and blinks remain
    // independent so a silent stage direction can still change the face.
    cue(mood) {
      const from = current;
      const target = Object.hasOwn(moods, mood)
        ? blend(rest, moods[mood], 0.88)
        : rest;
      return (age, open, round, accent, reduced = false) => {
        const u = reduced ? 1 : clamp(age / 0.19, 0, 1);
        draw(
          u === 1 ? target : blend(from, target, u * u * (3 - 2 * u)),
          open,
          round,
          accent,
        );
      };
    },
  };
}
