import { breezeTime } from "./decoration.mjs";
import * as T from "three";
import {
  group,
  egg,
  faces,
  rod,
  batch,
  sin,
  cos,
  dice,
  mesh,
} from "./shapes.mjs";
import { terrainY } from "./town.mjs";

function gull(scene) {
  const body = group(scene);
  egg(body, "#efefdb", 0, 0, 0, 0.09, 0.085, 0.256);
  egg(body, "#fff7da", 0, 0.072, 0.18, 0.068);
  rod(body, "#f8b643", [0, 0.053, 0.215], [0, 0.045, 0.339], 0.036, 0.005, 5);
  faces(body, "#e5eee8", [
    [0, 0, -0.12],
    [-0.11, 0.024, -0.374],
    [0.106, 0.035, -0.374],
  ]);
  batch(body);
  const wings = [-1, 1].map((s) => {
    const p = group(body);
    faces(p, "#e9e4ce", [
      [0, 0, 0.141],
      [s * 0.35, 0.095, 0.06],
      [0, 0, -0.107],
      [s * 0.35, 0.095, 0.06],
      [s * 0.32, 0.057, -0.123],
      [0, 0, -0.107],
    ]);
    faces(p, "#37464a", [
      [s * 0.35, 0.095, 0.06],
      [s * 0.65, 0.036, -0.237],
      [s * 0.32, 0.057, -0.123],
    ]);
    batch(p);
    return p;
  });
  return (t, x, y, z, yaw, bank) => {
    body.position.set(x, y, z);
    body.rotation.set(0, yaw, bank, "YXZ");
    const flap = 0.54 * sin(t * 8.83) * Math.max(0, sin(t * 1.48)) ** 2;
    wings[0].rotation.z = -flap;
    wings[1].rotation.z = flap;
  };
}

// Soft particles are drawn together. Smoke goes inland with the breeze.
function smoke(scene, night) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const c = canvas.getContext("2d"),
    r = c.createRadialGradient(32, 32, 1, 32, 32, 31);
  r.addColorStop(0, "#fff");
  r.addColorStop(1, "#fff0");
  c.fillStyle = r;
  c.fillRect(0, 0, 64, 64);
  const geometry = new T.BufferGeometry();
  const sources = [
    [41, 3, -11.92],
    [44.12, 1.38, -5.76],
    [95, terrainY(95, 35.81) + 0.46, 35.81],
    [3, terrainY(3, -50) + 10.22, -50],
  ];
  const position = new T.BufferAttribute(
    new Float32Array(sources.length * 12 * 3),
    3,
  );
  geometry.setAttribute("position", position);
  const alpha = new T.BufferAttribute(new Float32Array(position.count), 1);
  geometry.setAttribute("density", alpha);
  const mat = new T.PointsMaterial({
    color: "#e5dfd1",
    map: new T.CanvasTexture(canvas),
    transparent: true,
    size: 1.69,
    depthWrite: false,
  });
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "attribute float density; varying float fade;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n fade=density;",
      );
    s.fragmentShader =
      "varying float fade;\n" +
      s.fragmentShader.replace(
        "#include <map_particle_fragment>",
        "#include <map_particle_fragment>\n diffuseColor.a*=fade;",
      );
  };
  const cloud = new T.Points(geometry, mat);
  cloud.frustumCulled = false;
  scene.add(cloud);
  return (t) => {
    mat.opacity = 1 - night.value * 0.73;
    for (const [j, [x, y, z]] of sources.entries())
      for (let i = 0; i < 12; i++) {
        const f = (i / 12 + t * 0.257) % 1;
        position.setXYZ(
          j * 12 + i,
          x + f * f * 2.89 + 0.22 * sin(i + t * 2) * f,
          y + f * 3.19,
          z + 0.54 * f + 0.19 * cos(i + t * 1.43) * f,
        );
        alpha.setX(j * 12 + i, 0.29 * sin(f * 3.14) * (1 - f));
      }
    position.needsUpdate = alpha.needsUpdate = true;
  };
}

export function air(scene, night) {
  const plume = smoke(scene, night);
  const gulls = Array.from({ length: 9 }, () => gull(scene));
  const random = dice(445),
    drift = new T.BufferGeometry(),
    points = [];
  for (let i = 0; i < 210; i++)
    points.push(random() * 25, random() * 4, random() * 25);
  drift.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const motes = new T.Points(
    drift,
    new T.PointsMaterial({
      color: "#ffeb97",
      onBeforeCompile(shader) {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <color_fragment>",
          "#include <color_fragment>\n diffuseColor.a*=1.-smoothstep(.065,.49,length(gl_PointCoord-.5));",
        );
      },
      size: 0.038,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    }),
  );
  scene.add(motes);
  const haze = new T.ShaderMaterial({
    uniforms: { night },
    side: T.BackSide,
    depthWrite: false,
    vertexShader: `varying vec3 direction;
     void main(){direction=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
    fragmentShader: `varying vec3 direction;
     uniform float night;
     float star(vec2 p){
       vec2 id=floor(p);
       float seed=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.54);
       float d=length(fract(p)-.5);
       return step(.975,seed)*(1.-smoothstep(.012,.107,d));
     }
     void main(){
       vec3 n=normalize(direction);
       vec3 sky=mix(vec3(.67,.78,.74),vec3(.17,.5,.75),smoothstep(-.025,.46,n.y));
       float sun=pow(max(0.,dot(n,normalize(vec3(-.84,.33,.47)))),12.);
       float glow=max(0.,dot(n,normalize(vec3(-.92,.048,.38))));
       float stars=star(n.xz*114.+n.y*97.)*smoothstep(-.02,.12,n.y);
       vec3 blue=mix(vec3(.0144,.0284,.0802),vec3(.003,.008,.029),smoothstep(-.01,.31,n.y));
       blue+=vec3(.34,.58,.94)*(.21*pow(glow,123.)+smoothstep(.9995,.99968,glow)+.72*stars);
       gl_FragColor=vec4(mix(sky+sun*vec3(.32,.17,.058),blue,night),1.);
       #include <colorspace_fragment>
     }`,
  });
  const sky = mesh(scene, new T.SphereGeometry(66, 32, 16), haze);
  sky.castShadow = sky.receiveShadow = false;
  sky.renderOrder = 100;
  sky.frustumCulled = false;
  return (t, player) => {
    breezeTime.value = t;
    sky.position.copy(player);
    plume(t);
    motes.material.opacity = 0.68 + 0.28 * night.value;
    motes.material.size = 0.052 + 0.036 * night.value;
    const attr = drift.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      const j = i * 3;
      const near = (u, x) => u - 25 * Math.round((u - x) / 25);
      const x = near(points[j] + 0.64 * t + 0.27 * sin(t + i), player.x),
        z = near(points[j + 2] + 0.17 * t + 0.23 * cos(i * 0.48 + t), player.z);
      const h = terrainY(x, z) + points[j + 1] + sin(i + t) * 0.24;
      attr.setXYZ(i, x, x > 46 || Math.abs(z) > 22 ? h : -4, z);
    }
    attr.needsUpdate = true;
    motes.frustumCulled = false;
    for (let i = 0; i < gulls.length; i++) {
      const a = t * (0.22 + 0.014 * i) + i * 1.8;
      const x = -6 + cos(a) * (9 + (i % 3)),
        z = (i < 4 ? 0 : i < 7 ? -39 : 39) + sin(a) * 13;
      gulls[i](
        t + 4 * i,
        x,
        4.51 + night.value * 18 + 0.61 * (i % 4) + 1.26 * cos(a * 2),
        z,
        Math.atan2(-sin(a) * (9 + (i % 3)), cos(a) * 13),
        0.24 + 0.09 * sin(a * 3),
      );
    }
  };
}
