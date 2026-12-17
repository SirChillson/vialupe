import { terrainY } from "./town.mjs";
import { V, clamp, sin, cos } from "./shapes.mjs";
import { shortestTurn } from "./navigation.mjs";

export function conversationAngle(yaw, player, speaker) {
  // A line of sight parallel to the pair hides one face behind the other.
  // Correct just enough to see the speaker. Already side-on views stay put.
  const axis = Math.atan2(speaker.x - player.x, speaker.z - player.z);
  const angle = Math.atan(Math.tan(yaw - axis));
  return Math.sign(angle || 1) * Math.max(0, 0.72 - Math.abs(angle));
}

export function makeView(camera, world) {
  const center = V(0, 0.74, 0.29);
  const defaults = { yaw: 0.32, pitch: 0.759, zoom: 1.033 };
  const goal = { ...defaults },
    current = { ...defaults };
  const roofs = [...world.targets.values()].filter((t) => t.kind === "house");
  const dialog = document.getElementById("conversation");
  const north = document.querySelector("#north svg");
  let framing = 0,
    turning = 0;
  let shiftX = 0,
    shiftY = 0;
  function update(dt, player, sailing, shot) {
    for (const key in current) {
      const diff =
        key === "yaw"
          ? shortestTurn(current[key], goal[key])
          : goal[key] - current[key];
      current[key] +=
        Math.abs(diff) < 1e-5
          ? diff
          : diff * (1 - Math.exp(-(key === "zoom" ? 15 : 22) * dt));
    }
    if (dialog.hidden) framing = 0;
    turning += (framing - turning) * (1 - Math.exp(-6 * dt));
    if (Math.abs(turning - framing) < 1e-5) turning = framing;
    let yaw = current.yaw + turning,
      { pitch, zoom } = current;
    const focus = player.clone();
    focus.y += 0.83;
    center.lerp(focus, 1 - Math.exp(-14 * dt));
    let range =
      (sailing ? 16.8 : 15.28) *
      zoom *
      clamp(1 / Math.sqrt(camera.aspect), 1, 1.34);
    if (shot) {
      // Take a fixed viewpoint for the cords and the ritual only. Keep the
      // player's chosen camera angle for their return to free movement.
      center.set(...shot.center);
      yaw = shot.yaw;
      pitch = shot.pitch;
      range = shot.range;
    }
    camera.position
      .copy(center)
      .addScaledVector(
        V(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)),
        range,
      );
    // Leave intervening scenery intact. Lift only when the lens itself
    // would enter a building or hillside, feathering the approach at the eaves.
    if (!shot) {
      const lens = camera.position;
      lens.y = Math.max(lens.y, terrainY(lens.x, lens.z) + 0.48);
      for (const { bounds } of roofs) {
        const gap = Math.max(
          0,
          bounds.min.x - lens.x,
          lens.x - bounds.max.x,
          bounds.min.z - lens.z,
          lens.z - bounds.max.z,
        );
        const t = clamp(1 - gap / 2, 0, 1);
        lens.y +=
          Math.max(0, bounds.max.y + 0.44 - lens.y) * t * t * (3 - 2 * t);
      }
    }
    camera.lookAt(center);
    // In landscape on a phone, the conversation sits beside the actors.
    // Ease the projected centre into the space the dialogue leaves free.
    const sideways = innerHeight <= 500 && innerWidth > innerHeight;
    const offsetX = shot
      ? 0
      : sideways && !dialog.hidden
        ? -Math.min(innerWidth * 0.22, dialog.offsetWidth * 0.52)
        : 0;
    const offsetY = shot
      ? shot.shift
      : !sideways && !dialog.hidden && innerWidth <= 940
        ? Math.min(innerHeight * 0.155, dialog.offsetHeight * 0.46)
        : 0;
    const response = 1 - Math.exp(-9 * dt);
    shiftX += (offsetX - shiftX) * response;
    shiftY += (offsetY - shiftY) * response;
    if (Math.abs(shiftX) + Math.abs(shiftY) > 0.05)
      camera.setViewOffset(
        innerWidth,
        innerHeight,
        shiftX,
        shiftY,
        innerWidth,
        innerHeight,
      );
    else if (camera.view?.enabled) camera.clearViewOffset();
    camera.updateMatrixWorld();
    north.style.transform = "rotate(" + yaw + "rad)";
  }
  return {
    update,

    get yaw() {
      return current.yaw + turning;
    },
    framePair(player, speaker) {
      framing = conversationAngle(goal.yaw, player, speaker);
    },
    reset() {
      framing = 0;
      Object.assign(goal, defaults);
    },
    zoomBy(f) {
      goal.zoom = clamp(goal.zoom * f, 0.37, 1.62);
    },
    drag(dx, dy) {
      // Take control from the current composed angle without a jump.
      goal.yaw += turning;
      current.yaw += turning;
      framing = turning = 0;
      goal.yaw -= dx * 0.007;
      goal.pitch = clamp(goal.pitch + dy * 0.005, 0.23, 1.34);
    },
  };
}
