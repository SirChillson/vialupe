import * as T from "three";
import { V, clamp } from "../shapes.mjs";

// A second camera uses the exact world character and animator. A plain
// cyclorama keeps faces, silhouettes and foot contact easy to compare.
export function studio() {
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 25);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 768;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(301, 270, 19, 330, 328, 612);
  gradient.addColorStop(0, "#f6e2d1");
  gradient.addColorStop(0.67, "#e5cab6");
  gradient.addColorStop(1, "#c59e89");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 768, 768);
  scene.background = new T.CanvasTexture(canvas);
  scene.background.colorSpace = T.SRGBColorSpace;
  const key = new T.DirectionalLight("#fff0da", 2.84);
  key.position.set(2.37, 5.3, 5.4);
  key.castShadow = true;
  Object.assign(key.shadow.camera, {
    left: -2.65,
    right: 2.65,
    top: 2.6,
    bottom: -2,
    near: 1,
    far: 15,
  });
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.00026;
  key.shadow.normalBias = 0.0045;
  const rim = new T.DirectionalLight("#ffd39e", 2.41);
  rim.position.set(-3, 4, -4);
  scene.add(key, rim, new T.HemisphereLight("#f8f5ff", "#f1b891", 1.61));
  const floor = new T.Mesh(
    new T.PlaneGeometry(16, 16),
    new T.ShadowMaterial({
      opacity: 0.222,
      color: "#744b32",
      depthWrite: false,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  let zoom = 1;
  const mark = new T.Mesh(
    new T.RingGeometry(0.439, 0.467, 64),
    new T.MeshBasicMaterial({ color: 0xa8572e, side: T.DoubleSide }),
  );
  mark.rotation.x = -Math.PI / 2;
  mark.scale.y = 1.36;
  scene.add(mark);
  const spacing = 1.29;
  function pickBuild(x) {
    const worldX =
      camera.left + (x / innerWidth) * (camera.right - camera.left);
    const index = 1 + Math.round(worldX / spacing);
    if (index >= 0 && index <= 2) return index;
  }
  function render(renderer, height, target, dt, selected) {
    mark.visible = selected !== undefined;
    if (mark.visible) mark.position.set((selected - 1) * spacing, 0.009, 0);
    const w = innerWidth,
      h = innerHeight;
    const bounds = document.getElementById("editor").getBoundingClientRect();
    const width = bounds.width > w * 0.74 ? w : bounds.left;
    const top = document.getElementById("preview").getBoundingClientRect().top;
    zoom += (1 - Math.exp(-18 * dt)) * (target - zoom);
    const scale =
      Math.min(top / (height + 0.263), width / (mark.visible ? 4.05 : 1.84)) /
      zoom;
    const lift = clamp(1 - zoom, 0, 0.74) * height * 0.522;
    const y = height * 0.5 + lift;
    camera.left = (-0.5 * width) / scale;
    camera.right = camera.left + w / scale;
    camera.top = (top * 0.5) / scale;
    camera.bottom = camera.top - h / scale;
    camera.position.set(0, y + 0.478, 6);
    camera.lookAt(V(0, y, 0));
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  return { scene, render, spacing, pickBuild };
}
