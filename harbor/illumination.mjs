import * as T from "three";
import {
  group,
  batch,
  V,
  box,
  cylinder,
  rod,
  egg,
  sin,
  cos,
  tau,
  clamp,
} from "./shapes.mjs";

// A single mesh of overlapping, independently pulsing lobes per fire.
// Height, side and phase travel with each vertex. Tips lean in the breeze
// while the lower rings stay anchored to the fuel.
function fireGeometry(count) {
  const xyz = [],
    parts = [],
    indices = [];
  const sides = 8,
    levels = 9;
  for (let i = 0; i < count; i++) {
    const start = xyz.length / 3;
    for (let j = 0; j <= levels; j++)
      for (let k = 0; k < sides; k++) {
        const a = (k * tau) / sides,
          t = j / levels;
        xyz.push(cos(a), t, sin(a));
        parts.push(i * 2.4, i ? 1 : 0, i ? 0.64 + 0.22 * sin(i * 4.3) : 1);
        if (j < levels) {
          const p = start + j * sides + k,
            q = start + j * sides + ((k + 1) % sides);
          indices.push(p, p + sides, q, q, p + sides, q + sides);
        }
      }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("part", new T.Float32BufferAttribute(parts, 3));
  geo.setIndex(indices);
  geo.boundingSphere = new T.Sphere(V(0, 0.57, 0), 1.75);
  return geo;
}
const tongues = fireGeometry(8),
  wick = fireGeometry(1);
function fireMaterial(clock, seed) {
  return new T.ShaderMaterial({
    uniforms: { clock, seed: { value: seed } },
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    forceSinglePass: true,
    vertexShader: `
   attribute vec3 part;
   uniform float clock,seed;
   varying float height,heat;
   void main(){
     float h=position.y, t=clock*5.+seed, a=part.x;
     float f=t+a*4.;
     float rise=1.+.134*sin(f*1.21)+.102*sin(f*2.17+h*2.3);
     float w=h*6.-f*1.7;
     float radius=(.29+.18*sin(h*4.1))*(1.-h)*(.91-part.y*.39)*(1.+.18*sin(w));
     vec2 origin=vec2(cos(a),sin(a))*part.y*.32*(1.-.26*h);
     vec2 bend=vec2(.18+.14*sin(w*.71),.105*cos(w*.93))*h*h;
     vec2 p=origin+position.xz*radius+bend;
     float y=h*rise*part.z;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,y,p.y,1.);
     height=h;heat=clamp(.87-h*.98-part.y*.185+.072*sin(w+position.x*2.),0.,1.);
   }`,
    fragmentShader: `
   varying float height,heat;
   void main(){
     vec3 rgb=mix(vec3(.97,.068,.002),vec3(1.,.42,.016),smoothstep(.06,.52,heat));
     rgb=mix(rgb,vec3(1.,.95,.46),smoothstep(.46,.84,heat));
     gl_FragColor=vec4(rgb,(1.-smoothstep(.77,1.,height))*.83);
     #include <colorspace_fragment>
   }`,
  });
}
function sparks(parent, clock, seed) {
  const geometry = new T.BufferGeometry();
  const points = [];
  for (let i = 0; i < 16; i++)
    points.push(sin(i * 8.37) * 0.26, i / 16, cos(i * 3.82) * 0.27);
  geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const material = new T.ShaderMaterial({
    uniforms: { clock, seed: { value: seed } },
    transparent: true,
    depthWrite: false,
    vertexShader: `uniform float clock,seed; varying float life;
   void main(){
     float f=fract(position.y+clock*(.61+position.x)+seed);
     vec3 p=vec3(position.x+f*(.39+.21*sin(7.*f+seed+position.y*15.)),.24+f*1.68,position.z+f*.28*sin(f*4.));
     vec4 eye=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*eye;
     gl_PointSize=clamp(31.*length(modelMatrix[1].xyz)/max(.5,-eye.z),1.,4.);
     life=1.-smoothstep(.33,1.,f);
   }`,
    fragmentShader: `varying float life;
     void main(){gl_FragColor=vec4(1.,.42+.28*life,.033,life*(1.-smoothstep(.15,.5,length(gl_PointCoord-.5))));
     #include <colorspace_fragment>
   }`,
  });
  const pointsMesh = new T.Points(geometry, material);
  pointsMesh.renderOrder = 3;
  parent.add(pointsMesh);
}
function haloTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext("2d"),
    rad = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  for (const [t, a] of [
    [0, 1],
    [0.11, 0.62],
    [0.32, 0.21],
    [0.62, 0.048],
    [1, 0],
  ])
    rad.addColorStop(t, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 96, 96);
  return new T.CanvasTexture(canvas);
}
export function torchHandle(scene) {
  const g = group(scene);
  cylinder(g, "#76452b", 0, 0.103, 0, 0.032, 0.71, 0.05, 9);
  for (let i = 0; i < 6; i++)
    cylinder(
      g,
      i % 2 ? "#4e3024" : "#a56837",
      0,
      -0.153 + i * 0.049,
      0,
      0.043,
      0.044,
      0.043,
      9,
    );
  for (const y of [-0.227, 0.176, 0.379])
    cylinder(g, "#e89945", 0, y, 0, 0.053, 0.032, 0.054, 10);
  cylinder(g, "#44261c", 0, 0.452, 0, 0.054, 0.156, 0.102, 10);
  for (let i = 0; i < 5; i++)
    cylinder(
      g,
      i % 2 ? "#66351d" : "#bd652a",
      0,
      0.415 + i * 0.032,
      0,
      0.077 + i * 0.006,
      0.029,
      0.085 + i * 0.006,
      9,
    );
  return batch(g);
}
export function illumination(scene) {
  const clock = { value: 0 },
    night = { value: 0 },
    lights = [],
    fires = [],
    map = haloTexture();
  const pool = Array.from({ length: 6 }, () => {
    const light = new T.PointLight("#ffab5a", 0, 7, 1.7);
    scene.add(light);
    return light;
  });
  function source(parent, y, power, range, diameter, onlyNight = false) {
    const glow = new T.Sprite(
      new T.SpriteMaterial({
        map,
        color: "#ff982c",
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.scale.setScalar(diameter);
    glow.position.y = y;
    glow.raycast = () => {};
    glow.renderOrder = 2;
    parent.add(glow);
    const entry = {
      parent,
      power,
      range,
      onlyNight,
      glow,
      position: V(),
      seed: lights.length * 3.427,
    };
    lights.push(entry);
    return entry;
  }
  function flame(parent, h, w, power, range, small = false) {
    const emitter = group(parent);
    emitter.scale.set(w, h, w);
    const entry = source(
      parent,
      h * 0.37,
      power,
      range,
      Math.max(w * 3, h * 2.64),
    );
    const mesh = new T.Mesh(
      small ? wick : tongues,
      fireMaterial(clock, entry.seed),
    );
    mesh.renderOrder = 1;
    emitter.add(mesh);
    if (!small) {
      sparks(emitter, clock, entry.seed);
      fires.push(entry);
    }
    return entry;
  }
  // Glazed oil lantern with air vents and a metal lid. The casing is
  // independent of the building batch so the glass can brighten at dusk.
  const glass = new T.MeshBasicMaterial({ color: "#976034" });
  const darkGlass = new T.Color("#b97630"),
    litGlass = new T.Color("#ffde79");
  const panes = new T.MeshBasicMaterial({
    color: "#ffbd53",
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const windowGeo = new T.PlaneGeometry(0.99, 1.168);
  function windowAt(frame) {
    const pane = new T.Mesh(windowGeo, panes);
    frame.localToWorld(pane.position.set(0, 0, 0.037));
    frame.getWorldQuaternion(pane.quaternion);
    scene.add(pane);
  }
  function lantern(x, y, z, yaw = 0) {
    const hook = group(scene, x, y, z, yaw);
    box(hook, "#462f26", 0, 0.1, 0, 0.17, 0.59, 0.128);
    rod(hook, "#524032", [0, 0.39, 0], [0, 0.39, 0.51], 0.036);
    rod(hook, "#4b3931", [0, 0.13, 0.02], [0, 0.39, 0.39], 0.029);
    rod(hook, "#b98c4a", [0, 0.39, 0.43], [0, 0.237, 0.43], 0.022);
    for (const k of [-1, 1]) {
      cylinder(hook, "#83502c", 0, k * 0.18, 0.43, 0.177, 0.062, 0.167, 8);
      for (const d of [-1, 1])
        box(
          hook,
          "#543323",
          k * 0.087,
          0,
          0.43 + d * 0.087,
          0.028,
          0.352,
          0.028,
        );
    }
    cylinder(hook, "#ac6932", 0, 0.227, 0.43, 0.189, 0.087, 0.037, 8);
    batch(hook);
    const lamp = group(hook, 0, 0, 0.43);
    lamp.add(new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.32, 8), glass));
    source(lamp, 0, 6.4, 6.2, 2.13, true);
  }
  const torch = torchHandle(scene);
  const held = flame(group(torch, 0, 0.55, 0), 0.52, 0.271, 4.9, 6.1);
  held.handheld = true;
  const base = new T.PointLight("#ffad57", 0, 6.1, 1.29);
  scene.add(base);
  const up = V(0, 1, 0),
    axis = V();
  let target = 0;
  return {
    night,
    fires,
    flame,
    lantern,
    windowAt,
    torch,
    setNight(on) {
      target = Number(on);
    },
    update(t, dt, eye, actor, equipped) {
      clock.value = t;
      night.value += clamp(target - night.value, -dt * 0.97, dt * 0.97);
      const n = night.value;
      glass.color.copy(darkGlass).lerp(litGlass, n);
      panes.opacity = n * 0.91;
      torch.visible = held.active = equipped;
      if (equipped) {
        axis
          .set(0.35 + 0.034 * sin(3 * t), 1, 0.29)
          .normalize()
          .applyQuaternion(actor.root.getWorldQuaternion(torch.quaternion));
        torch.position.copy(actor.carryTorch(t, axis));
        torch.quaternion.setFromUnitVectors(up, axis);
      }
      base.intensity = 0;
      const nearby = [];
      for (const item of lights) {
        const { glow, seed, onlyNight, power, range } = item;
        if (item === held && !equipped) continue;
        glow.getWorldPosition(item.position);
        const strength =
          0.95 +
          0.061 * sin(t * 8 + seed) +
          0.043 * sin(t * 13.73 - seed) +
          0.033 * sin(t * 2.17);
        const distance = eye.distanceTo(item.position);
        glow.material.opacity =
          strength * (onlyNight ? n * 0.51 : 0.18 + 0.22 * n);
        item.strength = strength * power * (onlyNight ? n : 0.49 + 0.51 * n);
        if (item === held) {
          base.position.copy(item.position).addScaledVector(axis, 0.21);
          base.intensity = item.strength;
        } else if (distance < range + 16 && item.strength > 0) {
          item.weight = item.strength / (4 + distance * distance);
          nearby.push(item);
        }
      }
      // Crossfade at the light budget boundary, without recompiling the
      // scene's materials when a street enters or leaves the view.
      nearby.sort((a, b) => b.weight - a.weight);
      const floor = nearby[pool.length]?.weight ?? 0;
      for (const [i, l] of pool.entries()) {
        const s = nearby[i];
        if (!s) {
          l.intensity = 0;
          continue;
        }
        l.position.copy(s.position);
        l.distance = s.range;
        l.intensity = s.strength * clamp(3 * (1 - floor / s.weight), 0, 1);
      }
    },
  };
}
