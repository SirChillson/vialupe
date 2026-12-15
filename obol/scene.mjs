import * as T from "three";
import { V, landscape, pi, group, cyl, bake, box, gold, stone, white } from "./art.mjs";
import { Motion, footPose } from "./motion.mjs";
import { actor } from "./actors.mjs";
import { entities } from "./province.mjs";

function sea(night) {
  let mat = new T.ShaderMaterial({
    uniforms: { time: { value: 0 }, night: { value: +night } },
    vertexShader: `varying vec3 v; void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`,
    fragmentShader: `uniform float time,night;varying vec3 v;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.1,25.7)))*14531.11);}
 void main(){
 vec2 p=v.xz;
 float t=time*.57;
 float d=distance(cameraPosition,v);
 float deep=smoothstep(6.,29.,-p.y+2.*sin(.68*p.x+p.y));
 vec3 col=mix(vec3(.16,.78,.76),vec3(.025,.42,.62),deep);
 float a=sin(3.*p.y+.46*sin(p.x*3.+t)+t)+sin(8.*p.y+.8*cos(p.x*2.+p.y)-t);
 float b=sin(p.y*18.+sin(p.x*4.+t)+t);
 col+=.028*a+.012*b;
 vec2 u=p*vec2(1.6,9.);
 u.x+=sin(u.y*.24+t)*.7;
 if(hash(floor(u))>.77 && a+b>1.15)col+=vec3(.19,.15,.13);
 if(b+a>2.57 && hash(floor(u))>.65)col+=.42;
 if(abs(p.y+5.74)<.07*sin(6.*p.x+t)+.14&&abs(p.x)<20.6)col+=.4;
 col=mix(col,col*vec3(.27,.3,.395),night);
 gl_FragColor=vec4(mix(col,vec3(.85,.94,.94),smoothstep(22.,78.,d)*(1.-night)),1.);
 }`,
  });
  const m = new T.Mesh(new T.PlaneGeometry(260, 260), mat);
  m.rotation.x = -pi / 2;
  m.position.y = night ? -0.13 : -0.58;
  return m;
}
function dispose(obj) {
  obj.traverse((c) => {
    if (c.isMesh) c.geometry.dispose();
  });
  obj.removeFromParent();
}
export class View {
  constructor(canvas) {
    this.canvas = canvas;
    this.motion = new Motion();
    const r = (this.r = new T.WebGLRenderer({ canvas, antialias: true, alpha: false }));
    this.software = /swiftshader|llvmpipe/i.test(
      r
        .getContext()
        .getParameter(
          r.getContext().getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ||
            r.getContext().RENDERER,
        ),
    );
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    r.shadowMap.autoUpdate = false;
    this.studio = new T.Scene();
    this.studio.background = new T.Color("#262127");
    const hemi = new T.HemisphereLight(0xfff7ef, 0xbc8590, 1.8),
      key = new T.DirectionalLight(0xffe2bb, 2.45),
      rim = new T.DirectionalLight(0xffd882, 2.2);
    key.position.set(-4, 5, 5);
    rim.position.set(2, 4, -4);
    this.studio.add(hemi, key, rim);
    const plinth = (this.plinth = group(this.studio)),
      backdrop = group(this.studio);
    for (let [r, y, c] of [
      [1.6, -0.41, stone],
      [1.53, -0.29, gold],
      [1.45, -0.15, stone],
      [1.39, -0.08, white],
    ])
      cyl(plinth, c, 0, y, 0, r, 0.145, r, 36);
    for (let i = -5; i <= 5; i++) {
      cyl(backdrop, "#745144", i * 1.8, 2, -3, 0.4, 6, 0.46, 14);
      cyl(backdrop, "#b28241", i * 1.8, 0.15, -3, 0.51, 0.35);
      box(backdrop, "#46302a", i * 1.8, 2, -3.7, 1.82, 6, 0.1);
    }
    bake(plinth);
    bake(backdrop);

    this.cam = new T.PerspectiveCamera(39, 1, 0.12, 110);
    this.yaw = 0.43;
    this.pitch = 0.5;
    this.distance = 16.4;
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }
  resize() {
    this.w = innerWidth;
    this.h = innerHeight;
    this.cam.aspect = this.w / this.h;
    this.cam.updateProjectionMatrix();
    this.r.setPixelRatio(Math.min(devicePixelRatio, 1.6, (this.software ? 1280 : 1920) / this.w));
    this.r.setSize(this.w, this.h, false);
  }
  build(s) {
    if (this.scene) {
      dispose(this.scene);
      this.sun.shadow.dispose();
      this.water.material.dispose();
    }
    this.zone = s.zone;
    this.sparks = [];
    let scene = (this.scene = new T.Scene()),
      night = s.zone !== "port",
      bg = night ? 0x1c343d : 0xcceaf1;
    scene.background = new T.Color(bg);
    scene.fog = new T.Fog(bg, night ? 16 : 19, night ? 35 : 58);
    scene.add(
      new T.HemisphereLight(
        night ? 0xabbcfc : 0xfff9fc,
        night ? 0x7a6972 : 0xe6b9a1,
        night ? 1.35 : 1.83,
      ),
    );
    let sun = (this.sun = new T.DirectionalLight(night ? 0xffc28c : 0xffead2, night ? 1.74 : 2.28));
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, {
      left: -16,
      right: 16,
      top: 16,
      bottom: -16,
      near: 1,
      far: 76,
    });
    const res = this.software ? 1536 : 2048;
    sun.shadow.mapSize.set(res, res);
    this.shadowKey = null;
    sun.shadow.bias = -0.00022;
    sun.shadow.normalBias = 0.022;
    sun.shadow.radius = 2;
    scene.add(sun, sun.target);
    if (night)
      for (let k of [-1, 1])
        for (let z of [-8, 0, 8]) {
          const light = new T.PointLight(0xff7620, 16, 7, 1.65);
          light.position.set(k * 6, 2, z);
          scene.add(light);
        }
    this.water = sea(night);
    scene.add(this.water);
    Object.assign(this, landscape(scene, s.zone));
    this.actors = {};
    this.appearance = "";
    for (let [id, e] of Object.entries(entities)) {
      if (e.zone !== s.zone) continue;
      let a = (this.actors[id] = actor(scene, e.model));
      a.root.position.set(e.x, 0, e.z);
      a.root.rotation.y =
        a.arms.length || a.legs.length
          ? id === "cassius"
            ? 1.18
            : Math.sin(e.x * 44 + e.z) * 1.35
          : 0;
    }
    this.contact = group(scene);
    for (let i = 0; i < 4; i++) {
      let disk = new T.Mesh(
        new T.CircleGeometry(0.58 - i * 0.105, 16),
        new T.MeshBasicMaterial({
          color: 0x3b2013,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
        }),
      );
      disk.rotation.x = -pi / 2;
      disk.position.y = 0.032 + i * 0.001;
      this.contact.add(disk);
    }
    this.marker = group(scene);
    this.prayer = new T.Mesh(
      new T.TorusGeometry(0.78, 0.032, 5, 36),
      new T.MeshBasicMaterial({ color: 0x9edaff }),
    );
    this.prayer.rotation.x = pi / 2;
    scene.add(this.prayer);
    this.bits = new T.InstancedMesh(new T.OctahedronGeometry(0.073), new T.MeshBasicMaterial(), 48);
    this.bits.frustumCulled = false;
    scene.add(this.bits);
    for (let i = 0; i < 4; i++) {
      const mesh = new T.Mesh(
        new T.RingGeometry(0.674, 0.72, 18, 1, (i * pi) / 2 + 0.16, pi / 2 - 0.32),
        new T.MeshBasicMaterial({ color: 0xffe673, side: T.DoubleSide }),
      );
      mesh.rotation.x = -pi / 2;
      this.marker.add(mesh);
    }
    this.mark = new T.Mesh(
      new T.RingGeometry(0.42, 0.51, 4),
      new T.MeshBasicMaterial({ color: 0xffdd43, side: T.DoubleSide }),
    );
    this.mark.rotation.x = -pi / 2;
    scene.add(this.mark);
    this.warn = group(scene);
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++) {
        const tile = new T.Mesh(
          new T.PlaneGeometry(0.91, 0.91),
          new T.MeshBasicMaterial({ color: 0xff801c, transparent: true, opacity: 0.7 }),
        );
        tile.rotation.x = -pi / 2;
        tile.position.set(x, 0.06, z);
        this.warn.add(tile);
        const edge = new T.LineSegments(
          new T.EdgesGeometry(tile.geometry),
          new T.LineBasicMaterial({ color: 0xfff494 }),
        );
        tile.add(edge);
      }
  }
  project(x, y, z) {
    let p = new V(x, y, z).project(this.cam);
    return {
      x: ((p.x + 1) * this.w) / 2,
      y: ((1 - p.y) * this.h) / 2,
      visible: p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1,
    };
  }
  ground(x, y) {
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((2 * x) / this.w - 1, 1 - (2 * y) / this.h), this.cam);
    const point = ray.ray.intersectPlane(new T.Plane(new V(0, 1, 0), 0), new V());
    return point && { x: Math.round(point.x), z: Math.round(point.z) };
  }
  impact(id, damage, time) {
    const actor = this.actors[id];
    if (!actor) return;
    actor.hurt = time;
    for (let i = 0; i < 12; i++) {
      let angle = i * 2.39;
      this.sparks.push({
        time,
        start: actor.root.position.clone(),
        direction: new V(Math.cos(angle), 1 + (i % 3), Math.sin(angle)),
        color: damage ? (i % 2 ? "#ffbf48" : "#ff802b") : "#8bdfff",
      });
    }
  }
  draw(s, time, dt, preview, phase) {
    if (this.zone !== s.zone) this.build(s);
    const look = preview || s.look,
      key = JSON.stringify([look, s.gear]);
    if (key !== this.appearance) {
      let old = this.actors.player;
      if (old) dispose(old.root);
      let a = (this.actors.player = actor(this.scene, "player", look, s.gear));
      a.root.position.set(s.x, 0, s.z);
      a.root.rotation.y = old?.root.rotation.y ?? -0.13;
      this.appearance = key;
    }
    const player = this.actors.player.root,
      pos = player.position;
    const motion = this.motion;
    const target = entities[s.action?.id || s.enemy || s.visit];
    motion.sample(s, phase, dt, target);
    pos.set(motion.x, 0, motion.z);
    player.rotation.y = motion.yaw;
    const moving = motion.moving || motion.weight > 0;
    const hero = this.actors.player;
    hero.legs.forEach(({ thigh, shin, foot }, i) => {
      const pose = footPose(motion, i);
      thigh.position.y = 0.81 + motion.bob;
      thigh.rotation.x = pose.hip;
      shin.rotation.x = pose.knee;
      foot.rotation.x = pose.ankle;
    });
    if (preview) {
      const narrow = this.w <= 720;
      this.cam.position.set(0, narrow ? 0.08 : 1.48, narrow ? 8.4 : 4.9);
      this.cam.lookAt(0, narrow ? -0.28 : 1.1, 0);
      let at = player.position.clone(),
        ang = player.rotation.y;
      this.studio.add(player, this.contact);
      player.rotation.y = Math.sin(time * 0.9) * 0.49;
      player.position.set(narrow ? 0 : (-0.79 * this.w) / this.h, 0, 0);
      this.contact.position.copy(player.position);
      this.plinth.position.x = player.position.x;
      this.r.render(this.studio, this.cam);
      this.scene.add(player, this.contact);
      player.position.copy(at);
      player.rotation.y = ang;
      return;
    }
    this.contact.position.set(pos.x, 0, pos.z);
    this.marker.position.set(pos.x, 0.048, pos.z);
    this.mark.visible = !!s.path?.length;
    if (this.mark.visible) {
      const m = s.path.at(-1);
      this.mark.position.set(m.x, 0.054, m.z);
    }
    this.warn.visible = !!s.hazard;
    if (s.hazard) {
      this.warn.position.set(s.hazard.x, 0, s.hazard.z);
      this.warn.children.forEach((m) => (m.material.opacity = 0.5 + Math.sin(time * 12) * 0.23));
    }
    const cam = this.cam,
      yaw = this.yaw,
      d = this.distance,
      pitch = this.pitch;
    const focus = pos.clone().add(new V(0, 1.14, 0));
    cam.position
      .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      .multiplyScalar(d)
      .add(focus);
    cam.lookAt(focus);
    cam.updateMatrixWorld();
    for (const g of this.cover) {
      const p = g.position.clone().sub(pos),
        along = p.x * Math.sin(yaw) + p.z * Math.cos(yaw),
        side = Math.abs(p.x * Math.cos(yaw) - p.z * Math.sin(yaw));
      const r = g.children[0].geometry.boundingSphere?.radius ?? 3.7;
      g.visible = !(
        along > 0.28 &&
        along < d + 0.4 &&
        side < r * 0.8 &&
        along * Math.tan(pitch) < r * 1.25
      );
    }
    this.sun.target.position.set(Math.round(pos.x), 0, Math.round(pos.z));
    this.sun.position.copy(this.sun.target.position).add(new V(-16, 23, 9));
    this.boats.forEach((b, i) => {
      b.position.y = -0.57 + Math.sin(time + i) * 0.068;
      b.rotation.z = Math.sin(time * 0.74 + i) * 0.017;
    });
    this.water.material.uniforms.time.value = time;
    for (let [id, a] of Object.entries(this.actors)) {
      const self = id === "player",
        m = s.mobs?.[id];
      a.root.visible = !m?.respawn;
      if (!self && s.enemy === id)
        a.root.rotation.y = Math.atan2(pos.x - a.root.position.x, pos.z - a.root.position.z);
      const walk = self ? motion.swing : 0;
      const elapsed = time - (a.last ?? -1);
      const hit = elapsed < 0.48 ? Math.sin((Math.PI * elapsed) / 0.48) ** 2 : 0;
      if (a.legs.length) {
        const breath = 0.017 * Math.sin(time * 2.57 + a.root.position.x);
        a.body.position.y = self ? motion.bob + breath * (1 - motion.weight) : breath;
      }
      a.arms.forEach((l, i) => {
        if (self) l.position.y = 1.396 + motion.bob;
        l.rotation.x = (i ? -walk : walk) * 0.36 - 0.08 - (i ? 0 : hit * 2.13);
      });
      a.body.rotation.y = hit * 0.64 + walk * 0.065;
      const recoil = time - (a.hurt ?? -1);
      a.body.rotation.x = recoil < 0.26 ? -0.12 * Math.sin((Math.PI * recoil) / 0.26) : 0;
      if (self && s.action?.skill) {
        const effort = Math.max(0, Math.sin(time * 3.49));
        a.body.rotation.x = 0.14 * effort;
        a.arms[0].rotation.x -= effort * 1.53;
        a.arms[1].rotation.x -= effort * 0.54;
      }
    }
    const stamp = [
      this.zone,
      s.x,
      s.z,
      this.appearance,
      Math.round(yaw * 10),
      Math.round(pitch * 8),
    ].join("/");
    if (stamp !== this.shadowKey || moving || this.walking) {
      this.shadowKey = stamp;
      this.r.shadowMap.needsUpdate = true;
    }
    this.walking = moving;
    this.prayer.visible = !!s.prayer;
    this.prayer.position.copy(pos);
    this.prayer.position.y = 0.14 + 0.085 * Math.sin(time * 5);
    this.prayer.material.color.set(
      { Athena: "#6edfff", Artemis: "#a5ff89", Ares: "#ff7038", Dionysus: "#d073ff" }[s.prayer] ||
        "#ffffff",
    );
    this.sparks = this.sparks.filter((p) => time - p.time < 0.55).slice(-48);
    this.bits.count = this.sparks.length;
    this.sparks.forEach((p, i) => {
      let age = time - p.time,
        q = p.start.clone().addScaledVector(p.direction, age * 1.6);
      q.y += 1 - 8 * age * age;
      const scale = 1 - age * 1.8;
      this.bits.setMatrixAt(i, new T.Matrix4().makeScale(scale, scale, scale).setPosition(q));
      this.bits.setColorAt(i, new T.Color(p.color));
    });
    this.bits.instanceMatrix.needsUpdate = true;
    if (this.bits.instanceColor) this.bits.instanceColor.needsUpdate = true;
    this.r.render(this.scene, cam);
  }
}
