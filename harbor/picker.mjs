import * as T from "three";
import { V } from "./shapes.mjs";
import { level } from "./tide.mjs";
import { onLand } from "./navigation.mjs";

export function makePicker(world, anchor, camera) {
  const ray = new T.Raycaster(),
    floor = new T.Plane(V(0, 1, 0), 0);
  const pickups = [...world.targets.values()].filter((t) =>
    ["pickup", "beast"].includes(t.kind),
  );
  const figures = [...world.talk, ...pickups];
  const roots = [...world.targets.values()].map((t) => t.root);
  roots.push(anchor);
  function hitAt(x, y) {
    ray.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      camera,
    );
    const hits = ray.intersectObjects(roots, true);
    for (const hit of hits) {
      let o = hit.object;
      if (!o.visible) continue;
      if (o.material.transparent && !o.userData.targetId) continue;
      while (o && o !== anchor && !o.userData.targetId) o = o.parent;
      if (!o) continue;
      if (o === anchor) return { id: "self" };
      const t = world.targets.get(o.userData.targetId);
      if (t.root.visible && (t.kind !== "beast" || t.verbs.length)) return t;
    }
  }
  function pointAt(x, y, sailing) {
    ray.setFromCamera(
      { x: (x / innerWidth) * 2 - 1, y: 1 - (y / innerHeight) * 2 },
      camera,
    );
    if (!sailing) {
      const surface = ray.intersectObjects(world.ground, false)[0]?.point;
      if (surface) return [surface.x, surface.z];
    }
    floor.constant = sailing ? -level : 0;
    const p = ray.ray.intersectPlane(floor, V());
    return p ? [p.x, p.z] : null;
  }
  return (x, y, touch, sailing) => {
    const point = pointAt(x, y, sailing);
    if (!point) return [];
    if (sailing)
      return [
        { verb: "sail", label: "Sail here", point },
        { verb: "board", label: "Return to dock" },
      ];
    let t = hitAt(x, y);
    // Forgiving click area on small figures. Check visibility at the projected
    // centre too, so the extra margin never reaches through a building.
    if (!t || t.kind === "mosaic") {
      let best = touch ? 23 : 10;
      for (const n of figures) {
        if (!n.root.visible) continue;
        const p = V(
          n.point[0],
          n.root.position.y + (n.kind === "pickup" ? 0.08 : n.height * 0.53),
          n.point[1],
        ).project(camera);
        const u = ((p.x + 1) * innerWidth) / 2,
          v = ((1 - p.y) * innerHeight) / 2;
        const d = Math.hypot(u - x, v - y);
        if (d < best && p.z < 1 && hitAt(u, v) === n) {
          best = d;
          t = n;
        }
      }
    }
    const walk = { verb: "walk", label: "Walk here", point };
    if (!t) {
      if (point[0] < -5.6 && !onLand(...point))
        return [{ verb: "board", label: "Board", name: "Nikos’s skiff" }];
      return [walk];
    }
    if (t.id === "self")
      return [{ verb: "edit", label: "Edit character" }, walk];
    const item = (verb, label) => ({ verb, label, id: t.id, name: t.name });
    const list = t.verbs.map((verb) =>
      item(
        verb,
        { talk: "Talk to", pet: "Pet", trade: "Trade at" }[verb] ?? t.verb,
      ),
    );
    if (t.kind === "pickup") {
      for (const other of pickups) {
        if (
          other.kind === "pickup" &&
          other !== t &&
          other.root.visible &&
          other.root.position.distanceTo(t.root.position) < 0.36
        )
          list.push({
            verb: "pickup",
            label: "Take",
            id: other.id,
            name: other.name,
          });
      }
    }
    if (t.kind && t.kind !== "mosaic") walk.point = t.point.slice();
    if (t.height) walk.point = t.point.slice();
    const examine = item("examine", "Examine");
    if (!list.length && t.kind !== "mosaic") list.push(examine, walk);
    else list.push(walk, examine);
    return list;
  };
}
