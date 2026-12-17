import { floorY } from "./town.mjs";
import * as T from "three";
import { wave } from "./tide.mjs";
import {
  group,
  egg,
  box,
  cylinder,
  rod,
  batch,
  shadow,
  V,
  cos,
  sin,
  tau,
  pi,
} from "./shapes.mjs";
import { waters, capacity, shoal, items } from "./livelihood.mjs";

function fish(parent, color) {
  const g = group(parent);
  egg(g, color, 0, 0, 0, 0.061, 0.086, 0.183, true);
  egg(g, "#ffe8ad", 0, -0.028, 0.024, 0.058, 0.066, 0.146);
  for (const a of [-1, 1]) {
    egg(g, "#253541", a * 0.048, 0.02, 0.09, 0.012);
    egg(g, color, 0, 0.037 * a, -0.184, 0.029, 0.04, 0.074).rotation.x =
      0.68 * a;
  }
  return batch(g);
}
function shoals(scene, register) {
  const spots = [];
  for (const [id, w] of Object.entries(waters)) {
    const [x, z] = w.point,
      g = group(scene, x, 0, z);
    register(
      id,
      g,
      {
        name: w.name,
        verb: "Fish",
        landing: w.landing,
        examine: items[w.catch].name + " water. Watch for the gull.",
      },
      ["fish"],
    );
    const foam = new T.MeshBasicMaterial({ color: 0xbef8ed });
    const rings = [0, 1].map(() => {
      const m = new T.Mesh(new T.TorusGeometry(0.68, 0.016, 5, 48), foam);
      m.rotation.x = -pi / 2;
      g.add(m);
      return m;
    });
    // Keep the whole ripple selectable, even between jumps.
    const area = new T.Mesh(
      new T.CircleGeometry(0.72, 26),
      new T.MeshBasicMaterial({ visible: false }),
    );
    area.rotation.x = -pi / 2;
    g.add(area);
    const school = ["#3a90a8", "#ec9357", "#84c7be"].map((c) => fish(g, c));
    spots.push((t, active) => {
      g.position.y = wave(x, z, t) + 0.055;
      foam.color.set(active === id ? 0xffe8a4 : 0xb2ebe3);
      rings.forEach((m, i) => {
        const p = (0.46 * t + 0.5 * i) % 1;
        m.scale.setScalar(0.42 + p * 0.78);
        m.position.y = 0.046 * (1 - p);
      });
      school.forEach((m, i) => {
        const a = t * 1.9 + i * 2.08;
        m.position.set(
          0.42 * sin(a),
          0.26 * Math.max(0, sin(a * 1.5)) - 0.059,
          -0.39 * cos(a),
        );
        m.rotation.set(-0.65 * cos(a * 1.5), pi / 2 - a, 0, "YXZ");
      });
    });
  }
  const gull = group(scene);
  egg(gull, "#fff4d8", 0, 0, 0, 0.084, 0.089, 0.21, true);
  egg(gull, "#fffeef", 0, 0.067, 0.154, 0.073, 0.071, 0.088, true);
  rod(gull, "#e5952f", [0, 0.064, 0.228], [0, 0.05, 0.299], 0.03, 0.004);
  batch(gull);
  const wings = [-1, 1].map((a) => {
    const w = group(gull);
    rod(w, "#efe9d5", [0, 0, 0], [a * 0.22, 0.08, 0], 0.076, 0.045);
    rod(
      w,
      "#45424a",
      [a * 0.22, 0.08, 0],
      [a * 0.46, 0.02, -0.108],
      0.05,
      0.001,
    );
    return batch(w);
  });
  return (t, tick) => {
    const id = shoal(tick),
      [x, z] = waters[id].point;
    spots.forEach((f) => f(t, id));
    gull.position.set(
      x + 0.59 * sin(t * 1.7),
      0.65 + 0.16 * sin(t * 2.5),
      z + 0.59 * cos(t * 1.7),
    );
    gull.rotation.y = pi / 2 + t * 1.7;
    wings.forEach(
      (w, i) => (w.rotation.z = (i ? 1 : -1) * (0.3 + 0.56 * sin(8 * t))),
    );
  };
}
function hearth(scene, register, blocks) {
  const x = -2.94,
    z = -1.07,
    g = group(scene, x, 0, z);
  cylinder(g, "#87634f", 0, 0.19, 0, 0.395, 0.38, 0.47, 14);
  for (let i = 0; i < 12; i++) {
    const t = (i * tau) / 12;
    box(
      g,
      i % 2 ? "#b48663" : "#c29879",
      sin(t) * 0.421,
      0.201,
      cos(t) * 0.421,
      0.207,
      0.254,
      0.073,
    ).rotation.y = t;
  }
  cylinder(g, "#543b32", 0, 0.104, 0, 0.463, 0.038, 0.463, 12);
  cylinder(g, "#502e21", 0, 0.383, 0, 0.415, 0.035);
  for (let i = 0; i < 16; i++) {
    const a = (tau * i) / 16;
    box(
      g,
      ["#c87e54", "#aa5534", "#dc9263"][i % 3],
      sin(a) * 0.443,
      0.409,
      cos(a) * 0.443,
      0.167,
      0.125,
      0.109,
    ).rotation.y = a;
    egg(
      g,
      i % 2 ? "#b44220" : "#f18d22",
      sin(a) * 0.246,
      0.411,
      cos(a) * 0.246,
      0.1,
      0.073,
      0.1,
    );
  }
  for (let i = -3; i <= 3; i++)
    box(
      g,
      "#3e3030",
      i * 0.101,
      0.52,
      0,
      0.022,
      0.024,
      0.99 - Math.abs(i) * 0.067,
    );
  for (const a of [-1, 1])
    box(g, "#58433b", 0, 0.506, a * 0.307, 0.786, 0.035, 0.031);
  batch(g);
  shadow(g, 0, 0.017, 0, 1.7);
  const flames = Array.from({ length: 7 }, (_, i) => {
    const sprite = new T.Mesh(
      new T.ConeGeometry(0.077, 0.32, 5),
      new T.MeshBasicMaterial({ color: i % 2 ? 0xffce48 : 0xff7723 }),
    );
    sprite.position.set(0.234 * sin(4 * i), 0.546, 0.194 * cos(4 * i));
    g.add(sprite);
    return sprite;
  });
  register(
    "hearth",
    g,
    {
      name: "Quayside grill",
      verb: "Cook at",
      landing: [-2.04, -0.94],
      examine: "Still hot. By long custom, the last cook cleans it.",
    },
    ["cook"],
  );
  blocks.push([x, z, 0.53]);
  return (t) =>
    flames.forEach((f, i) => {
      f.scale.y = 0.73 + 0.34 * sin(t * 7 + i * 12) + 0.22 * cos(t * 13 + i);
      f.position.y = 0.39 + 0.152 * f.scale.y;
      f.rotation.z = 0.19 * cos(t * 7 + i);
    });
}
function breakfast(scene, register) {
  const g = group(scene, -1.83, 0, 3.44);
  cylinder(g, "#b84f31", 0, 0.081, 0, 0.128, 0.142, 0.23);
  cylinder(g, "#ffd487", 0, 0.16, 0, 0.235, 0.033);
  cylinder(g, "#77351d", 0, 0.18, 0, 0.198, 0.01);
  batch(g);
  const meal = fish(g, "#70a7b2");
  meal.position.y = 0.218;
  meal.rotation.y = 0.88;
  register(
    "bowl",
    g,
    {
      name: "The cat’s bowl",
      verb: "Feed at",
      landing: [-1.25, 3.33],
      examine: "An old soup bowl. Someone’s scratched a fish into the bottom.",
    },
    ["feed"],
  );
  const stool = group(scene, -3.21, 0, 3.97);
  for (let i = 0; i < 3; i++)
    rod(
      stool,
      "#7d4a2c",
      [sin(i * 2.1) * 0.213, 0, cos(i * 2.1) * 0.213],
      [sin(i * 2.1) * 0.149, 0.427, cos(i * 2.1) * 0.149],
      0.037,
    );
  cylinder(stool, "#b7773d", 0, 0.441, 0, 0.274, 0.074);
  batch(stool);
  const jar = group(scene, -2.62, 0, 2.917);
  egg(jar, "#b76132", 0, 0.17, 0, 0.187, 0.199, 0.187, true);
  cylinder(jar, "#f4bb76", 0, 0.337, 0, 0.111, 0.049, 0.136);
  cylinder(jar, "#986034", 0, 0.365, 0, 0.121, 0.01);
  for (let i = 0; i < 6; i++)
    cylinder(
      jar,
      "#ffce54",
      sin(4 * i) * 0.053,
      0.381 + i * 0.004,
      cos(4 * i) * 0.071,
      0.033,
      0.011,
    );
  batch(jar);
  return (s) => {
    meal.visible = ["jar", "hired"].includes(s.breakfast);
    stool.visible = s.breakfast === "hired";
    jar.visible = s.breakfast === "jar";
  };
}
function drops(scene, register) {
  const bag = group();
  egg(bag, "#ae6330", 0, 0.131, 0, 0.173, 0.152, 0.173, true);
  cylinder(bag, "#e9b15e", 0, 0.28, 0, 0.057, 0.082, 0.12);
  cylinder(bag, "#664129", 0, 0.244, 0, 0.081, 0.031);
  cylinder(bag, "#f4c25f", 0, 0.326, 0, 0.096, 0.016);
  batch(bag);
  const piles = Array.from({ length: capacity }, (_, i) => {
    const g = bag.clone();
    scene.add(g);
    g.visible = false;
    return register("drop" + i, g, { verb: "Take", index: i, reach: 0.64 }, [
      "pickup",
    ]);
  });
  return (s) =>
    piles.forEach((p, i) => {
      const v = s.ground[i];
      p.root.visible = !!v;
      if (!v) return;
      const item = items[v.id];
      p.name = item.name + (v.qty > 1 ? " × " + v.qty : "");
      p.examine = item.about;
      p.point = v.point.slice();
      p.root.position.set(
        p.point[0],
        floorY(...p.point) + 0.05 * (i % 4),
        p.point[1],
      );
    });
}
function tools(scene) {
  const up = V(0, 1, 0);
  function span(g, a, b) {
    const v = b.clone().sub(a);
    g.position.copy(a);
    g.scale.y = v.length();
    g.quaternion.setFromUnitVectors(up, v.normalize());
  }
  const reed = group(scene),
    cord = group(scene),
    kebab = group(scene);
  cylinder(reed, "#bc823d", 0, 0.47, 0, 0.021, 1.16, 0.008);
  for (let i = 0; i < 4; i++)
    cylinder(reed, "#483429", 0, 0.23 * i, 0, 0.023 - i * 0.003, 0.026);
  cylinder(cord, "#ffedb8", 0, 0.5, 0, 0.005, 1);
  cylinder(kebab, "#794122", 0, 0.5, 0, 0.014, 1);
  batch(reed);
  batch(cord);
  batch(kebab);
  const float = group(scene);
  egg(float, "#be3e29", 0, 0.02, 0, 0.057, 0.098, 0.057);
  cylinder(float, "#fff2c2", 0, 0.04, 0, 0.059, 0.04);
  batch(float);
  const fillet = fish(scene, "#ee9859");
  const skewers = group(scene);
  rod(skewers, "#93562c", [0, 0, -0.225], [0, 0, 0.225], 0.01);
  for (let i = -1; i <= 1; i++) {
    egg(skewers, "#d45c3d", 0, 0, 0.114 * i, 0.073, 0.059, 0.054, true);
    cylinder(skewers, "#f7a163", 0, 0.036, 0.114 * i, 0.054, 0.027, 0.061, 9);
  }
  batch(skewers);
  const net = group(scene);
  for (let i = 0; i < 12; i++) {
    const a = (tau * i) / 12;
    const rim = (b) => [0.43 * sin(b), 0, 0.43 * cos(b)];
    rod(net, "#e9c185", rim(a), rim(a + tau / 12), 0.013);
    rod(net, "#e1d0a7", [0, 0.24, 0], rim(a), 0.006);
    rod(net, "#e1d0a7", rim(a), rim(a + tau / 3), 0.005);
    egg(net, "#754d34", ...rim(a), 0.026);
  }
  batch(net);
  return (player, job, t, f) => {
    const fishing = !!job?.spot;
    reed.visible = fishing && job.tool === "rod";
    net.visible = fishing && job.tool === "net";
    cord.visible = fishing;
    float.visible = fishing && !net.visible;
    kebab.visible = !!job && !fishing;
    skewers.visible = job?.dish === "skewer";
    fillet.visible = kebab.visible && !skewers.visible;
    if (!job) return;
    const pull = Math.max(0, 1 - 6 * Math.min(1 - f, f)) ** 2;
    player.reachForward(0.66 + 0.24 * pull + 0.032 * sin(t * 4));
    const hand = player.sockets.rightHand.getWorldPosition(V());
    if (fishing) {
      const [x, z] = waters[job.spot].point;
      const end = V(
        x + 0.12 * sin(t),
        wave(x, z, t) + 0.041,
        z + 0.109 * cos(t),
      );
      let tip = hand;
      if (reed.visible) {
        tip = hand.clone().lerp(end, 0.68);
        tip.y = hand.y + 0.34 + pull * 0.49;
        span(reed, hand, tip);
      }
      end.lerp(tip, pull * 0.84);
      if (net.visible) {
        const scale = 1 - 0.74 * pull;
        net.scale.set(scale, 1, scale);
        net.position.copy(end);
        net.position.y -= 0.02 + 0.17 * pull;
        end.y = net.position.y + 0.24;
      }
      float.position.copy(end);
      span(cord, tip, end);
    } else {
      const end = V(-2.94, 0.667 + pull * 0.164, -1.07);
      span(kebab, hand, end);
      const food = skewers.visible ? skewers : fillet;
      food.position.copy(end);
      food.rotation.set(t * 2, pi / 2, 0.14);
    }
  };
}
export function worksites(scene, register, targets, blocks) {
  const water = shoals(scene, register),
    fire = hearth(scene, register, blocks),
    props = tools(scene);
  const supply = breakfast(scene, register),
    piles = drops(scene, register);
  for (const shop of ["fruit", "fish"])
    targets.get(shop).verbs.unshift("trade");
  targets.get("counter").verbs.push("trade");
  const cat = targets.get("cat");
  const old = cat.examine;
  return {
    fed: false,
    sync(s) {
      supply(s);
      piles(s);
      this.fed = ["jar", "hired"].includes(s.breakfast);
      cat.examine = this.fed
        ? "He checks the bowl for a second sardine. Then he checks again."
        : old;
    },
    update(t, s, player, job, f) {
      water(t, s.tick);
      fire(t);
      props(player, job, t, f);
    },
  };
}
