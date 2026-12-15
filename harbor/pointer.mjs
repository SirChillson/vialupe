// A press becomes exactly one of tap, menu or camera gesture. In particular,
// lifting a second finger never converts the remaining finger into a tap.
export function bindPointer(
  canvas,
  { pick, choose, options, hover, drag, zoom, dismiss },
) {
  const points = new Map();
  let gesture = false,
    hold,
    mouse = null;
  function hide() {
    hover(null);
    mouse = null;
  }
  canvas.onwheel = (e) => {
    e.preventDefault();
    hide();
    dismiss();
    const delta =
      e.deltaY * (e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? innerHeight : 1);
    zoom(Math.exp(Math.max(-250, Math.min(250, delta)) * 0.0016));
  };
  canvas.oncontextmenu = (e) => e.preventDefault();
  canvas.onpointerdown = (e) => {
    hide();
    dismiss();
    clearTimeout(hold);
    const { pointerId: id, clientX: x, clientY: y } = e;
    canvas.setPointerCapture(id);
    points.set(id, { x, y });
    gesture = points.size > 1 || e.button === 1;
    if (!gesture && e.pointerType !== "mouse") {
      hold = setTimeout(() => {
        gesture = true;
        options(pick(x, y, true), x, y);
      }, 440);
    }
  };
  function span() {
    const [a, b] = points.values();
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  canvas.onpointermove = (e) => {
    const { clientX: x, clientY: y } = e,
      p = points.get(e.pointerId);
    if (!p) {
      if (e.pointerType === "mouse") {
        mouse = { x, y };
        hover(pick(x, y), x, y);
      }
      return;
    }
    const dx = x - p.x,
      dy = y - p.y;
    if (!gesture && Math.hypot(dx, dy) < (e.pointerType === "mouse" ? 5 : 9))
      return;
    gesture = true;
    clearTimeout(hold);
    const before = points.size === 2 ? span() : 0;
    p.x = x;
    p.y = y;
    if (points.size === 1) {
      canvas.style.cursor = "grabbing";
      drag(dx, dy);
    } else if (before && span()) zoom(before / span());
  };
  canvas.onpointerleave = hide;
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
    if (points.delete(e.pointerId)) {
      clearTimeout(hold);
      gesture = true;
      canvas.style.cursor = "";
    }
  };
  canvas.onpointerup = (e) => {
    clearTimeout(hold);
    if (!points.delete(e.pointerId)) return;
    canvas.style.cursor = "";
    if (gesture) return;
    const x = e.clientX,
      y = e.clientY;
    const list = pick(x, y, e.pointerType !== "mouse");
    if (e.button === 2) options(list, x, y);
    else if (e.button === 0) choose(list[0]);
  };
  let last = 0;
  return function refresh(time) {
    if (mouse && time - last > 0.09) {
      hover(pick(mouse.x, mouse.y), mouse.x, mouse.y);
      last = time;
    }
  };
}
