import { engine } from "./engine.mjs";
import { settings } from "./catalog.mjs";

const preference = "obol.port.sound.v1";
const byId = (id) => document.getElementById(id);

export function soundClient() {
  let levels = settings(),
    graph,
    ctx,
    score = "aegean";
  try {
    levels = settings(JSON.parse(localStorage.getItem(preference)));
  } catch {}
  const toggle = byId("audioButton"),
    panel = byId("mixer"),
    mute = byId("mute");
  function refresh() {
    toggle.classList.toggle("silent", levels.muted);
    mute.setAttribute("aria-pressed", String(levels.muted));
    mute.textContent = levels.muted ? "Unmute" : "Mute all";
    graph?.mix(levels);
  }
  function save() {
    refresh();
    try {
      localStorage.setItem(preference, JSON.stringify(levels));
    } catch {}
  }
  function unlock() {
    if (document.hidden || levels.muted) return;
    try {
      if (!ctx) {
        ctx = new AudioContext();
        graph = engine(ctx);
        graph.mix(levels);
        graph.setMusic(score);
      }
      if (ctx.state !== "running") ctx.resume().catch(() => {});
    } catch {
      toggle.disabled = true;
      toggle.title = "Audio unavailable in this browser";
      for (const e of gestures) document.removeEventListener(e, unlock, true);
    }
  }
  const gestures = ["pointerdown", "pointerup", "keydown", "click"];
  for (const e of gestures) document.addEventListener(e, unlock, true);
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else unlock();
  });
  function show(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.onclick = () => show(panel.hidden);
  mute.onclick = () => {
    levels.muted = !levels.muted;
    save();
    if (!levels.muted) unlock();
  };
  for (const input of panel.querySelectorAll("input")) {
    input.value = levels[input.name];
    input.oninput = () => {
      levels[input.name] = Number(input.value);
      save();
    };
  }
  document.addEventListener("pointerdown", (e) => {
    if (
      !panel.hidden &&
      !panel.contains(e.target) &&
      !toggle.contains(e.target)
    )
      show(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) {
      e.stopPropagation();
      show(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("button") && !e.target.closest("#mute"))
      graph?.sound("tap", null, 1, "interface");
  });
  refresh();
  return {
    update: (...args) => graph?.update(...args),
    impact: (...args) => graph?.impact(...args),
    ring: (...args) => graph?.ring(...args),
    play: (...args) => graph?.sound(...args),
    setMusic(id) {
      score = id;
      graph?.setMusic(id);
    },
  };
}
