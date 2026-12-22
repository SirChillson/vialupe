import { itemModel } from "./pickups.mjs";
import * as T from "three";
import {
  V,
  group,
  batch,
  egg,
  rod,
  cylinder,
  clamp,
  pi,
  tau,
  sin,
  cos,
} from "./shapes.mjs";
import { wave } from "./tide.mjs";
import { waters } from "./livelihood.mjs";
import { castMotion } from "./characters/angling.mjs";

const up = V(0, 1, 0),
  flax = "#f2d49b",
  bark = "#794126",
  brass = "#edaf53";

// A narrow curved cord with a real diameter even when seen edge-on.
// Reuse its buffers through casting, slack, tension and retrieval.
function cord(parent) {
  const n = 14,
    positions = new T.BufferAttribute(new Float32Array(12 * (n + 1)), 3);
  const geo = new T.BufferGeometry(),
    indices = [];
  for (let i = 0; i < n * 4; i++) {
    const j = i % 4 === 3 ? i - 3 : i + 1;
    indices.push(i, j, j + 4, i, j + 4, i + 4);
  }
  geo.setIndex(indices);
  geo.setAttribute("position", positions.setUsage(T.DynamicDrawUsage));
  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ color: flax, side: T.DoubleSide }),
  );
  parent.add(mesh);
  mesh.frustumCulled = false;
  const tangent = V(),
    side = V(),
    across = V(),
    center = V(),
    p = V();
  return (a, b, sag, radius) => {
    const dir = side.subVectors(b, a);
    if (Math.hypot(dir.x, dir.z) < 0.0001) side.set(1, 0, 0);
    else side.set(dir.z, 0, -dir.x).normalize();
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      center.lerpVectors(a, b, u).y -= sag * 4 * u * (1 - u);
      tangent.subVectors(b, a).y -= sag * 4 * (1 - 2 * u);
      across.crossVectors(side, tangent).normalize();
      for (let j = 0; j < 4; j++) {
        p.copy(center).addScaledVector(
          j % 2 ? side : across,
          j < 2 ? radius : -radius,
        );
        positions.setXYZ(i * 4 + j, p.x, p.y, p.z);
      }
    }
    positions.needsUpdate = true;
  };
}

function reed(parent) {
  const pole = group(parent);
  cylinder(pole, bark, 0, 0, 0, 0.026, 0.31, 0.026);
  for (const y of [-0.144, -0.108, 0.109, 0.142])
    cylinder(pole, brass, 0, y, 0, 0.028, 0.014);
  batch(pole);
  // Rotate a chain of rigid cane sections. The tip can yield to a bite
  // without stretching the pole between the hand and a scripted point.
  let joint = pole;
  const links = [];
  for (let i = 0; i < 6; i++) {
    joint = group(joint, 0, i ? 0.229 : 0.145, 0);
    const r = 0.021 - 0.0025 * i;
    cylinder(
      joint,
      i % 2 ? "#ce8744" : "#d1974a",
      0,
      0.114,
      0,
      r,
      0.234,
      r - 0.0025,
      8,
    );
    cylinder(joint, "#70381e", 0, 0.216, 0, r + 0.002, 0.031, r + 0.002, 8);
    cylinder(joint, brass, 0, 0.213, 0, r + 0.0025, 0.009, r + 0.0025, 8);
    batch(joint);
    links.push(joint);
  }
  return (hand, heading, m) => {
    pole.position.copy(hand);
    pole.rotation.set(pi / 2 - m.pitch, heading, 0, "YXZ");
    links.forEach((part, i) => {
      part.rotation.x =
        (i + 1) * (0.005 + 0.024 * m.bite + 0.023 * m.strike - 0.016 * m.cast);
    });
    return joint.localToWorld(V(0, 0.23, 0));
  };
}

function reel(parent) {
  const spool = group(parent);
  cylinder(spool, bark, 0, 0.043, 0, 0.023, 0.314, 0.023);
  for (const y of [0.097, 0.189])
    cylinder(spool, bark, 0, y, 0, 0.079, 0.017, 0.078, 11);
  for (let j = 0; j < 6; j++)
    cylinder(
      spool,
      j % 2 ? flax : "#d1995c",
      0,
      0.11 + 0.013 * j,
      0,
      0.061,
      0.014,
      0.061,
      14,
    );
  cylinder(spool, brass, 0, 0.202, 0, 0.021, 0.014);
  return batch(spool);
}

function bobber(parent) {
  const g = group(parent);
  cylinder(g, bark, 0, 0.018, 0, 0.011, 0.247);
  egg(g, "#bf402b", 0, 0, 0, 0.054, 0.091, 0.054, true);
  cylinder(g, "#fff4d2", 0, 0.016, 0, 0.055, 0.039);
  cylinder(g, brass, 0, 0.122, 0, 0.015, 0.032);
  return batch(g);
}

// Keep the heavy sinkers round while the mesh opens wide and then
// gathers under the bridle. The diamond knots meet at shared vertices.
function castNet(parent) {
  const mesh = group(parent),
    rim = group(parent),
    n = 16,
    rows = 7;
  const node = (i, j) => {
    const u = j / rows,
      a = ((i + 0.5 * (j % 2)) * tau) / n,
      r = 0.06 + 0.94 * u;
    return [r * sin(a), -u, r * cos(a)];
  };
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < rows; j++) {
      const a = node(i, j);
      for (const k of [i, i + (j % 2 ? 1 : -1)])
        rod(mesh, flax, a, node(k, j + 1), 0.006, 0.006, 4);
    }
    const a = node(i, rows),
      b = node(i + 1, rows);
    rod(mesh, "#c18a49", a, b, 0.018, 0.018, 5);
    rod(mesh, bark, node(i, 0), node(i + 1, 0), 0.017, 0.017, 5);
    if (i % 4 === 0) rod(mesh, "#f4c273", [0, 0.13, 0], a, 0.012, 0.012, 5);
    egg(rim, "#564835", a[0], 0, a[2], 0.052, 0.036, 0.052, true);
  }
  batch(mesh);
  batch(rim);
  // Gather the weighted perimeter into a purse beneath the catch.
  const lattice = mesh.children[0],
    geo = lattice.geometry;
  const gathered = geo.attributes.position.clone();
  for (let i = 0; i < gathered.count; i++) {
    const u = clamp(-gathered.getY(i), 0, 1);
    const width = 0.06 + 0.94 * u;
    const pocket = 0.06 + 0.27 * u + 0.79 * sin(u * pi * 0.88) ** 1.4;
    const k = pocket / width;
    gathered.setXYZ(
      i,
      gathered.getX(i) * k,
      gathered.getY(i),
      gathered.getZ(i) * k,
    );
  }
  geo.morphAttributes.position = [gathered];
  lattice.updateMorphTargets();
  return (end, m) => {
    const spread = m.flight * m.flight * (3 - 2 * m.flight) * (1 - m.haul);
    const width =
      0.133 + 0.539 * spread * (1 - 0.53 * m.strike - 0.44 * m.pull);
    const depth = 0.454 - 0.257 * spread + 0.159 * m.strike;
    mesh.position.copy(end);
    mesh.scale.set(width, depth, width);
    rim.position.copy(end);
    rim.position.y -= depth;
    const closed =
      1 - clamp(m.flight * 2, 0, 1) * (1 - clamp(m.haul * 2.7, 0, 1));
    lattice.morphTargetInfluences[0] = closed;
    const edge = width * (1 - 0.475 * closed);
    rim.scale.set(edge, 0.2 + edge, edge);
    return { bridle: end.clone().addScaledVector(up, 0.13 * depth), depth };
  };
}

function impact(parent) {
  const foam = new T.MeshBasicMaterial({
    color: 0xe4fff5,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const ring = new T.Mesh(new T.RingGeometry(0.93, 1, 38), foam);
  ring.rotation.x = -pi / 2;
  parent.add(ring);
  const spray = group(parent);
  for (let i = 0; i < 12; i++)
    egg(
      spray,
      "#c2f4ed",
      sin(i * 2.4),
      0.42 + 0.41 * sin(i * 4),
      cos(i * 2.4),
      0.052,
      0.119,
      0.052,
    );
  batch(spray);
  return (target, f, net) => {
    const u = clamp((f - 0.355) * 7, 0, 1);
    ring.visible = spray.visible = u > 0 && u < 1;
    if (!ring.visible) return;
    const r = (net ? 0.49 : 0.04) + 0.51 * u;
    ring.position.copy(target).y += 0.034;
    ring.scale.setScalar(r);
    foam.opacity = 0.78 * (1 - u);
    spray.position.copy(target);
    spray.scale.set(r, 4 * u * (1 - u) * (net ? 0.39 : 0.22), r);
  };
}

function landCatch(parent) {
  const rig = group(parent),
    cache = new Map();
  let current;
  return (id, f, t, end, heading, depth) => {
    rig.visible = f > 0.7 && f < 1;
    if (!rig.visible) return;
    const net = depth > 0;
    if (!cache.has(id)) {
      const model = itemModel(rig, id);
      model.position.y = -0.079;
      cache.set(id, model);
    }
    if (current) current.visible = false;
    current = cache.get(id);
    current.visible = true;
    current.position.x = net ? 0 : -0.269;
    rig.position.copy(end);
    const flutter = sin(21 * t);
    if (net) {
      rig.position.y -= depth * (id === "octopus" ? 0.69 : 0.56);
      rig.rotation.set(
        0.07 * flutter,
        heading + 0.27 * sin(t * 8),
        id === "octopus" ? 0 : pi / 2,
        "YXZ",
      );
    } else {
      rig.position.y -= 0.106;
      rig.rotation.set(
        0.28 * flutter,
        heading + 0.43 * sin(t * 10),
        pi / 2 + 0.18 * flutter,
        "YXZ",
      );
    }
    rig.scale.setScalar(
      (net ? 0.47 : 0.69) *
        clamp((f - 0.7) * 45, 0, 1) *
        clamp((1 - f) * 34, 0, 1),
    );
  };
}

export function tackle(scene) {
  const gear = group(scene),
    cane = group(gear),
    web = group(gear);
  const spool = reel(gear),
    float = bobber(gear);
  const bend = reed(cane),
    spread = castNet(web),
    feed = cord(gear),
    leader = cord(gear),
    splash = impact(gear);
  // Carry the line through the channel in the guiding fist, with a
  // short tail below the left hand while paying out line on the rod.
  const heldLine = group(gear);
  cylinder(heldLine, flax, 0, 0, 0, 1, 1, 1, 6);
  batch(heldLine);
  const land = landCatch(gear);
  gear.name = "Fishing tackle";
  return (actor, job, t, f) => {
    gear.visible = !!job?.spot;
    if (!gear.visible) return;
    const net = (web.visible = job.tool === "net"),
      pole = (cane.visible = job.tool === "rod");
    spool.visible = !pole;
    float.visible = !net;
    const m = castMotion(job.tool, f, t, job.hooked);
    actor.angle(m);
    const [x, z] = waters[job.spot].point;
    const origin = actor.root.getWorldPosition(V());
    const heading = Math.atan2(x - origin.x, z - origin.z);
    const forward = V(sin(heading), 0, cos(heading));
    const axis = pole
      ? forward
          .clone()
          .multiplyScalar(cos(m.pitch))
          .addScaledVector(up, sin(m.pitch))
      : up;
    const right = actor.grip("right", axis, pole ? 0.026 : net ? 0.013 : 0.008);
    const left = actor.grip("left", up, pole ? 0.009 : 0.023);
    spool.position.copy(left);
    heldLine.position.copy(pole ? left : right);
    const gauge = net ? 0.012 : 0.007;
    heldLine.scale.set(gauge, 0.185, gauge);
    const standing = left.clone().addScaledVector(up, pole ? -0.091 : 0.146);
    const guide = pole
      ? right.clone().addScaledVector(axis, 0.166)
      : right.clone().addScaledVector(up, 0.09);
    feed(standing, guide, 0.056 + 0.105 * m.ready, pole ? 0.006 : 0.009);
    const tip = pole
      ? bend(right, heading, m)
      : right.clone().addScaledVector(up, -0.083);
    const water = V(x, 0, z).addScaledVector(
      forward,
      pole ? 0.62 : net ? 0.113 : 0.03,
    );
    water.x += 0.055 * sin(t * 1.23);
    water.z += 0.059 * cos(t);
    water.y = wave(water.x, water.z, t);
    splash(water, f, net);
    // Carry the float near the left hand until release. On the way back
    // lift it out of the water before bringing it in over the stone quay.
    const start = pole ? standing.clone() : tip.clone();
    start.addScaledVector(forward, 0.103).y -= net ? 0.084 : 0.154;
    const end = water.clone();
    end.y += net ? 0.178 - 0.145 * m.strike : 0.036 - 0.165 * m.bite;
    const fly = m.flight;
    const airborne = start.clone().lerp(end, fly);
    airborne.y += 4 * fly * (1 - fly) * (pole ? 0.97 : net ? 0.615 : 0.57);
    airborne.lerp(start, m.haul);
    airborne.y += m.pull * (net ? 0.462 : 0.36);
    const load = net ? spread(airborne, m) : null;
    const hook = load?.bridle ?? airborne.clone().addScaledVector(up, 0.14);
    land(
      waters[job.spot].catch,
      job.hooked ? f : 0,
      t,
      airborne,
      heading,
      load?.depth ?? 0,
    );
    float.position.copy(airborne);
    const slack =
      0.018 + 0.14 * sin(fly * pi) + (pole ? 0.093 : 0.014) * m.ready;
    leader(tip, hook, slack, net ? 0.013 : 0.006);
  };
}
