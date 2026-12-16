import test from "node:test";
import assert from "node:assert/strict";
import { bindPointer, bindIcon } from "./pointer.mjs";

function surface() {
  const calls = [];
  const canvas = { style: {}, setPointerCapture() {} };
  bindPointer(canvas, {
    pick: () => ["first", "second"],
    choose: (v) => calls.push(v),
    options: () => calls.push("menu"),
    hover: () => {},
    dismiss: () => {},
    zoom: (factor) => calls.push(factor),
    drag: () => calls.push("orbit"),
  });
  function event(type, x, id = 1, button = 0, pointerType = "mouse") {
    canvas["onpointer" + type]({
      pointerId: id,
      pointerType,
      clientX: x,
      clientY: 0,
      button,
    });
  }
  return { calls, event };
}
test("right-click opens actions, dragging the same button only orbits", () => {
  const { event, calls } = surface();
  event("down", 0, 1, 2);
  event("up", 1, 1, 2);
  event("down", 0, 1, 2);
  event("move", 35, 1, 2);
  event("up", 35, 1, 2);
  assert.deepEqual(calls, ["menu", "orbit"]);
});
test("pinching, lifting and touch cancellation cannot issue a walk", () => {
  const { event, calls } = surface();
  const touch = (t, x, id) => event(t, x, id, 0, "touch");
  touch("down", 0, 1);
  touch("down", 50, 2);
  touch("move", 100, 2);
  touch("up", 100, 2);
  touch("up", 0, 1);
  touch("down", 0, 1);
  touch("cancel", 0, 1);
  touch("up", 0, 1);
  assert.deepEqual(calls, [0.5]);
  touch("down", 2, 3);
  touch("up", 2, 3);
  assert.deepEqual(calls, [0.5, "first"]);
});
test("press and hold invokes the context menu once and suppresses the tap", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { event, calls } = surface();
  event("down", 10, 1, 0, "touch");
  t.mock.timers.tick(450);
  event("up", 10, 1, 0, "touch");
  assert.deepEqual(calls, ["menu"]);
});

test("shop inventory keeps sales behind the context menu and suppresses the trailing tap", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const el = {
    setAttribute() {},
    getBoundingClientRect() {
      return { left: 0, top: 0, width: 40, height: 40 };
    },
    isConnected: true,
  };
  const calls = [];
  bindIcon(el, {
    title: "Sardine",
    hint: "2 obols",
    primary: () => calls.push("inspect"),
    actions: () => [{ label: "Sell 1", run: () => calls.push("sold") }],
    menu: (entries) => calls.push(entries[0].label),
    tip() {},
  });
  const mouse = { pointerType: "mouse", detail: 1, preventDefault() {} };
  const touch = { ...mouse, pointerType: "touch" };
  el.onpointerdown(mouse);
  el.onclick(mouse);
  el.onpointerdown(mouse);
  el.oncontextmenu(mouse);
  el.onpointerdown(touch);
  t.mock.timers.tick(450);
  el.oncontextmenu(touch);
  el.onpointerup(touch);
  el.onclick(touch);
  assert.deepEqual(calls, ["inspect", "Sell 1", "Sell 1"]);
});
