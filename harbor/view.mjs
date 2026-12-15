import * as T from "three";
import { V, clamp, sin, cos } from "./shapes.mjs";
import { shortestTurn } from "./navigation.mjs";

// A local cutaway preserves the roof and the building's shadow, even at a
// low angle. Only the area that would cover the player opens up.
function cutaway(target) {
  const hole = { value: new T.Vector3() };
  target.root.traverse((obj) => {
    if (!obj.isMesh) return;
    const mat = (obj.material = obj.material.clone());
    mat.onBeforeCompile = (s) => {
      s.uniforms.aperture = hole;
      s.fragmentShader =
        "uniform vec3 aperture;\n" +
        s.fragmentShader.replace(
          "#include <clipping_planes_fragment>",
          `#include <clipping_planes_fragment>
         if(aperture.z > 0.0) {
           float r = distance(gl_FragCoord.xy, aperture.xy) / aperture.z;
           float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
           if(r < .78 + grain*.22) discard;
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
  function update(dt, player, sailing) {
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
    const yaw = current.yaw + turning,
      { pitch, zoom } = current;
    const focus = player.clone();
    focus.y += 0.83;
    center.lerp(focus, 1 - Math.exp(-14 * dt));
    const range =
      (sailing ? 16.8 : 15.28) *
      zoom *
      clamp(1 / Math.sqrt(camera.aspect), 1, 1.34);
    camera.position
      .copy(center)
      .addScaledVector(
        V(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)),
        range,
      );
    camera.lookAt(center);
    // In landscape on a phone, the conversation sits beside the actors.
    // Ease the projected centre into the space the dialogue leaves free.
    const sideways = innerHeight <= 480 && innerWidth > innerHeight;
    const offsetX =
      sideways && !dialog.hidden
        ? Math.min(innerWidth * 0.22, dialog.offsetWidth * 0.52)
        : 0;
    const offsetY =
      !sideways && !dialog.hidden
        ? Math.min(innerHeight * 0.155, dialog.offsetHeight * 0.46)
        : 0;
    const response = 1 - Math.exp(-9 * dt);
    shiftX += (offsetX - shiftX) * response;
    shiftY += (offsetY - shiftY) * response;
    if (shiftX + shiftY > 0.05)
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
        p.z * 0.89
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

// A small stage for a speaker's portrait. Reuse the actual meshes, including
// their current clothing and hair. Copy once on opening a conversation.
export function portraitPainter(renderer, canvas) {
  const stage = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  stage.background = new T.Color("#dca75e");
  const key = new T.DirectionalLight("#ffefcb", 2.52);
  key.position.set(-3, 4, 5);
  stage.add(key, new T.HemisphereLight("#fff8f2", "#e2a080", 1.78));
  return (target) => {
    const copy = target.root.clone();
    copy.position.set(0, 0, 0);
    copy.rotation.set(0, 0.31, 0);
    stage.add(copy);
    const cat = target.id === "cat",
      r = cat ? 0.33 : 0.335,
      y = target.height - (cat ? 0.25 : 0.265);
    camera.left = -r;
    camera.right = r;
    camera.top = r;
    camera.bottom = -r;
    camera.position.set(0.04, y + 0.16, 3);
    camera.lookAt(0, y, 0);
    camera.updateProjectionMatrix();
    const size = 200;
    renderer.setViewport(0, 0, size, size);
    renderer.setScissor(0, 0, size, size);
    renderer.setScissorTest(true);
    renderer.render(stage, camera);
    const side = Math.floor(size * renderer.getPixelRatio());
    canvas
      .getContext("2d")
      .drawImage(
        renderer.domElement,
        0,
        renderer.domElement.height - side,
        side,
        side,
        0,
        0,
        canvas.width,
        canvas.height,
      );
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, innerWidth, innerHeight);
    stage.remove(copy);
  };
}
