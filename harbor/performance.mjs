import * as T from "three";
import { V, clamp, sin } from "./shapes.mjs";

// Approximate silent speech by distributing short vowels and rests through
// each phrase. No timers accumulate, and no advancing game clock is needed.
export function phrasing(text, mood) {
  const spans = [];
  let at = 0.08;
  for (const part of text.toLowerCase().match(/[a-z’]+|[.,!?…—]/g) ?? []) {
    if (!/[a-z]/.test(part)) {
      at += part === "," ? 0.14 : 0.24;
      continue;
    }
    const sounds = part.match(/[aeiouy]+/g) ?? ["a"];
    for (const vowel of sounds) {
      const length =
        mood === "shout" ? 0.29 : 0.143 + Math.min(2, part.length / 5) * 0.056;
      spans.push({
        at,
        length,
        round: /[ou]/.test(vowel),
        size: /[aou]/.test(vowel) ? 1 : 0.67,
      });
      at += length;
    }
    at += /^[bmp]/.test(part) ? 0.075 : 0.023;
  }
  return (t) => {
    const p = spans.find((s) => s.at <= t && t < s.at + s.length);
    if (!p) return [0, 0];
    const wave = sin((Math.PI * (t - p.at)) / p.length);
    return [
      wave * p.size * (mood === "quiet" ? 0.44 : mood === "shout" ? 1.36 : 1),
      p.round ? wave : 0,
    ];
  };
}
const unit = (x) => clamp(x, 0, 1);
// The clone shares wardrobe geometry. Only the head and the mouth opening
// are private to the performance, so facial movement cannot alter a world mesh.
function expression(head) {
  const portrait = head.getObjectByName("Portrait"),
    mesh = portrait.children[0];
  const geo = (mesh.geometry = mesh.geometry.clone());
  const vertices = geo.attributes.position,
    scale = head.userData.unit;
  const lips = portrait.userData.lips;
  const indices = [],
    moves = [];
  const gap = new T.BufferGeometry();
  const points = new T.Float32BufferAttribute(
    new Float32Array(lips.length * 6),
    3,
  );
  gap.setAttribute("position", points);
  for (let i = 0; i < lips.length - 1; i++) {
    const j = i * 2;
    indices.push(j, j + 1, j + 2, j + 2, j + 1, j + 3);
  }
  gap.setIndex(indices);
  const inside = new T.Mesh(
    gap,
    new T.MeshBasicMaterial({ color: "#471e1c", side: T.DoubleSide }),
  );
  inside.frustumCulled = false;
  head.add(inside);
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      y = vertices.getY(i),
      z = vertices.getZ(i);
    const h = y / scale,
      r = Math.abs(x) / scale,
      depth = z / scale;
    const jaw = unit((-h - 86) / 25) * unit((depth + 12) / 98);
    const lip =
      unit((61 - r) / 31) *
      unit((depth - 138) / 11) *
      unit((36 - Math.abs(h + 98)) / 15);
    const brow =
      unit((depth - 119) / 9) *
      unit((h - 17) / 11) *
      unit((70 - h) / 15) *
      unit((r - 15) / 12);
    if (jaw || lip || brow) moves.push({ i, x, y, z, jaw, lip, brow });
  }
  return {
    dispose() {
      geo.dispose();
      gap.dispose();
      inside.material.dispose();
    },
    set(open, round, smile, brow) {
      for (const v of moves) {
        const drop = open * (v.jaw * 14 + v.lip * 4);
        vertices.setXYZ(
          v.i,
          v.x * (1 - v.lip * round * 0.24),
          v.y +
            scale *
              (v.brow *
                (brow * (v.x < 0 ? 1 : 0.52) +
                  6 * unit((78 - Math.abs(v.x) / scale) / 46)) +
                smile * v.lip * (Math.abs(v.x) / scale) * 0.22 -
                drop),
          v.z + scale * (v.lip * round * 5 - v.jaw * open * 1.5),
        );
      }
      vertices.needsUpdate = true;
      lips.forEach(([x, y, z], i) => {
        const u = sin((Math.PI * i) / (lips.length - 1));
        const w = x * (1 - round * 0.26 * u);
        const top = y + scale * (2 + ((smile * Math.abs(x)) / scale) * 0.2);
        points.setXYZ(i * 2, w, top, z + scale * (4 + round * 6));
        points.setXYZ(
          i * 2 + 1,
          w,
          top - scale * (open * 22 + 3) * u,
          z + scale * (5 + round * 6),
        );
      });
      points.needsUpdate = true;
    },
  };
}
export function portraitPainter(canvas) {
  const stage = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  const key = new T.DirectionalLight("#fff3d6", 2.56);
  key.position.set(-3, 4, 5);
  const rim = new T.DirectionalLight("#ffcd7f", 3);
  rim.position.set(2, 1, -3);
  stage.add(key, rim, new T.HemisphereLight("#fff8f2", "#e2a080", 1.72));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let renderer,
    copy,
    face,
    head,
    lids,
    current,
    speech,
    start,
    last,
    intent,
    eyesY;
  function release() {
    face?.dispose();
    copy?.removeFromParent();
    head = face = copy = current = null;
  }
  function begin(target, cue, t) {
    if (!renderer) {
      renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setSize(256, 256, false);
    }
    if (current !== target) {
      release();
      current = target;
      copy = target.root.clone();
      stage.add(copy);
      copy.position.set(0, 0, 0);
      copy.rotation.set(0, cue.who === "you" ? -0.245 : 0.245, 0);
      head = copy.getObjectByName("Head");
      if (head) {
        face = expression(head);
        lids = head.getObjectByName("Lids");
        eyesY = head.userData.unit;
      }
      const focus = head ? head.getWorldPosition(V()) : V(0, 0.28, 0);
      const r = head
        ? 303 * head.userData.unit * head.getWorldScale(V()).y
        : 0.302;
      Object.assign(camera, { left: -r, right: r, top: r, bottom: -r });
      camera.position.set(focus.x, focus.y + 0.068, 3);
      camera.lookAt(focus.x, focus.y - (head ? 0.075 * r : 0), 0);
      camera.updateProjectionMatrix();
    }
    intent = cue.mood;
    speech = phrasing(cue.silent ? "" : cue.text, intent);
    start = t;
    last = -Infinity;
    update(t);
  }
  function update(t) {
    if (!copy || t - last < 1 / 40 || (reduced.matches && last >= start))
      return;
    last = t;
    const age = reduced.matches ? 0 : t - start;
    const [open, round] = speech(age);
    if (head) {
      const blink = Math.max(0, 1 - Math.abs((t % 3.77) - 0.92) / 0.105);
      lids.scale.y = eyesY * (1 - (reduced.matches ? 0 : 0.968 * blink));
      const emphasis = sin(unit(age * 1.38) * Math.PI);
      const wary = intent === "wary" || intent === "smile";
      head.rotation.set(
        -0.04 +
          0.025 * sin(age * 3) +
          open * 0.047 +
          (intent === "down"
            ? 0.23
            : intent === "quiet"
              ? 0.107
              : intent === "shout"
                ? -0.16
                : 0),
        0.04 * sin(1.9 * age) + (wary ? -0.46 * emphasis : 0),
        -0.036 + (intent === "dry" ? 0.13 : 0),
      );
      face.set(
        open,
        round,
        intent === "smile" ? 1 : intent === "down" ? -0.45 : 0,
        (intent === "dry" ? -7 : 2) + emphasis * (wary ? 13 : 6),
      );
    } else copy.rotation.z = 0.055 * sin(age * 2);
    renderer.render(stage, camera);
  }
  return { begin, update, release };
}
