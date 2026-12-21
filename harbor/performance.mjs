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
// The portrait borrows the speaking actor’s face geometry. Only the
// camera, head pose and blinking are local to this stage.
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
    perform,
    head,
    lids,
    current,
    speech,
    start,
    last,
    intent,
    eyesY;
  function release() {
    current?.face?.reset();
    copy?.removeFromParent();
    head = perform = copy = current = null;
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
    perform = target.face?.cue(intent);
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
      perform?.(age, open, round, emphasis * (wary ? 8 : 4), reduced.matches);
      lids.scale.y =
        eyesY *
        (current.face?.aperture ?? 1) *
        (1 - (reduced.matches ? 0 : 0.968 * blink));
    } else copy.rotation.z = 0.055 * sin(age * 2);
    renderer.render(stage, camera);
  }
  return { begin, update, release };
}
