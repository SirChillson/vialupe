import * as T from "three";
import { V, clamp, sin, cos } from "./shapes.mjs";
import { shortestTurn } from "./navigation.mjs";

// A local cutaway preserves the roof and the building's shadow, even at a
// low angle. Only the area that would cover the player opens up.
// Use one stable edge for both the renderer and pointer picking. A band of
// screen-space noise here made roof tiles sparkle during camera drags.
const opening = 0.89;
function cutaway(target) {
  const hole = { value: new T.Vector3() };
  target.root.traverse((obj) => {
    if (!obj.isMesh) return;
    const surface=obj.material.onBeforeCompile;
    const mat = (obj.material = obj.material.clone());
    mat.onBeforeCompile = (s,renderer) => {
      surface.call(mat,s,renderer);
      s.uniforms.aperture = hole;
      s.fragmentShader =
        "uniform vec3 aperture;\n" +
        s.fragmentShader.replace(
          "#include <clipping_planes_fragment>",
          `#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           if(r < ${opening}) discard;
         }`,
        );
    };
  });
  return hole.value;
}
export function conversationAngle(yaw, player, speaker) {
  // A line of sight parallel to the pair hides one face behind the other.
  // Correct just enough to see the speaker. Already side-on views stay put.
  const axis = Math.atan2(speaker.x - player.x, speaker.z - player.z);
  const angle = Math.atan(Math.tan(yaw - axis));
  return Math.sign(angle || 1) * Math.max(0, 0.72 - Math.abs(angle));
}

export function makeView(camera, renderer, world) {
  const center = V(0, 0.74, 0.29),
    ray = new T.Ray(),
    hit = V(),
    screen = V();
  const defaults = { yaw: 0.55, pitch: 0.61, zoom: 0.92 };
  const goal = { ...defaults },
    current = { ...defaults };
  const layers = world.occluders.map((target) => ({
    target,
    hole: cutaway(target),
    amount: 0,
  }));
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
    screen.copy(focus).project(camera);
    const { width, height } = renderer.domElement;
    const radius = Math.max(height * 0.23, (height * 2.95) / range);
    const full = Math.hypot(width, height);
    const start = V();
    for (const layer of layers) {
      const { target, hole } = layer;
      let obstructs = false;
      for (const y of [0, 0.69, -0.52]) {
        start.copy(focus);
        start.y += y;
        ray.origin.copy(start);
        ray.direction.subVectors(camera.position, start).normalize();
        if (
          ray.intersectBox(target.bounds, hit) &&
          hit.distanceTo(start) < range &&
          (!target.bounds.containsPoint(start) || target.kind === "tree")
        ) {
          obstructs = true;
          break;
        }
      }
      // Near the lens a single leaf can fill the viewport. Widen the
      // opening continuously until the near object is entirely cut away.
      const gap = target.bounds.distanceToPoint(camera.position);
      const proximity = clamp(1 - gap / (range * 0.53), 0, 1);
      if (gap < 0.35) obstructs = true;
      const delta = dt * (obstructs ? 10 : -5);
      layer.amount = clamp(layer.amount + delta, 0, 1);
      hole.set(
        ((1 + screen.x) * width) / 2,
        ((1 + screen.y) * height) / 2,
        layer.amount * (radius + proximity * proximity * full),
      );
    }
    north.style.transform = "rotate(" + yaw + "rad)";
  }
  function hidden(target, x, y) {
    const p = layers.find((l) => l.target === target)?.hole;
    const d = renderer.getPixelRatio();
    return (
      p &&
      Math.hypot(x * d - p.x, renderer.domElement.height - y * d - p.y) <
        p.z * opening
    );
  }
  return {
    update,
    hidden,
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
