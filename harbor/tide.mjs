import { coil } from "./craft.mjs";
import * as T from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import {
  group,
  egg,
  box,
  faces,
  profile,
  batch,
  cylinder,
  line,
  rod,
  clamp,
  sin,
  cos,
  pi,
} from "./shapes.mjs";
export const level = -0.68;
export function wave(x, z, t) {
  return (
    level +
    0.056 * sin(1.45 * x + 0.66 * z - t * 1.6) +
    0.034 * sin(2.5 * z - 0.75 * x - t * 1.95) +
    0.016 * cos(4.1 * x + 2.9 * z + t * 2.3)
  );
}
const shader = {
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    clock: { value: 0 },
    wake: { value: new T.Vector4() },
  },
  vertexShader: `
 uniform float clock;
 uniform mat4 textureMatrix;
 varying vec4 reflected;
 varying vec3 world;
 float tide(vec2 p,float t){
   return .056*sin(1.45*p.x+.66*p.y-t*1.6)+.034*sin(2.5*p.y-.75*p.x-t*1.95)+.016*cos(4.1*p.x+2.9*p.y+t*2.3);
 }
 void main(){
  vec3 pos=position;
  world=(modelMatrix*vec4(pos,1.)).xyz;
  reflected=textureMatrix*vec4(pos,1.);
  pos.z=tide(world.xz,clock);world.y+=pos.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,
  fragmentShader: `
 uniform float clock;
 uniform sampler2D tDiffuse;
 uniform vec4 wake;
 varying vec3 world;
 varying vec4 reflected;
 float ripple(vec2 p, float t){
  return sin(p.x*7.+sin(p.y*3.-t)+p.y*4.+t)*.6+sin(p.y*13.+2.*sin(p.x*4.+t)-1.8*t)*.38+sin(26.*p.x+13.*p.y-t)*.14;
 }
 void main(){
  vec2 p=world.xz;
  float t=clock;
  vec3 view=normalize(cameraPosition-world);
  // Continuous analytic slope even when a distant triangle spans several ripples.
  float a=.056*cos(1.45*p.x+.66*p.y-t*1.6);
  float b=.034*cos(2.5*p.y-.75*p.x-t*1.95);
  float c=-.016*sin(4.1*p.x+2.9*p.y+t*2.3);
  vec3 N=normalize(vec3(-1.45*a+.75*b-4.1*c,1.,-.66*a-2.5*b-2.9*c));
  float r=ripple(p,t);
  N=normalize(N+vec3(.088*r,0.,.094*ripple(p.yx,t*.8)));
  float grazing=pow(1.-max(dot(N,view),0.),3.);
  vec2 uv=reflected.xy/reflected.w;
  vec3 mirrored=texture2D(tDiffuse,clamp(uv+.041*N.xz,0.002,.998)).rgb;
  float coast=-p.x-5.5+.97*smoothstep(21.,34.,abs(p.y+1.));
  float deep=smoothstep(.0,16.,coast+r+.7*sin(p.x*1.34+p.y));
  vec3 col=mix(vec3(.005,.364,.361),vec3(.003,.088,.16),deep)*(.92+.16*r+N.x*.29);
  col=mix(col,mirrored,.115+grazing*.76);
  float highlight=max(0.,dot(reflect(-view,N),normalize(vec3(-.46,.65,-.47))));
  col+=vec3(1.,.89,.62)*(pow(highlight,168.)*.28+pow(highlight,890.)*1.45);
  vec2 d=p-wake.xy;
  float along=-dot(d,wake.zw);
  float across=abs(dot(d,vec2(-wake.w,wake.z)));
  float trace=abs(across-(.53+along*.31))+.11*r;
  float foam=(1.-smoothstep(.02,.24,trace))*smoothstep(-1.6,.3,along)*(1.-smoothstep(.2,5.,along))*length(wake.zw);
  foam+=1.-smoothstep(.04,.29,coast+.135*r+.08*sin(p.y*4.+t));
  col=mix(col,vec3(.78,.99,.94),clamp(foam*.61,0.,.8));
  col=mix(col,vec3(.64,.826,.86),smoothstep(25.,67.,distance(cameraPosition,world)));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`,
};
function surface() {
  // Concentrate the waves near the playable shoreline, spread the outer
  // rings to the horizon. The fragment shader keeps the same detail.
  const geo = new T.PlaneGeometry(2, 2, 168, 168),
    pos = geo.attributes.position;
  const expand = (v) => 24 * v + 52 * v ** 7;
  for (let i = 0; i < pos.count; i++)
    pos.setXY(
      i,
      Math.min(11.42, expand(pos.getX(i))),
      1.7 * expand(pos.getY(i)),
    );
  return geo;
}
export function ocean(parent) {
  const sea = new Reflector(surface(), {
    textureWidth: 640,
    textureHeight: 384,
    shader,
    clipBias: 0.001,
    multisample: 0,
  });
  sea.rotation.x = -pi / 2;
  sea.position.set(-16, level, 0);
  sea.raycast = () => {};
  sea.geometry.computeBoundingSphere();
  parent.add(sea);
  return (t, boat, speed, player) => {
    sea.visible = player.x < 45;
    const { clock, wake } = sea.material.uniforms;
    clock.value = t;
    const a = boat.rotation.y;
    wake.value.set(
      boat.position.x,
      boat.position.z,
      sin(a) * speed,
      cos(a) * speed,
    );
  };
}
const oak = "#744128",
  honey = "#c88243",
  wood = "#874420",
  edge = "#e8ae5b",
  blue = "#22435a",
  rust = "#aa3524",
  linen = "#ffedbd";
export function ship(parent, x, z, yaw, size = 1, sail = false) {
  const boat = group(parent, x, level, z, yaw),
    g = group(boat);
  boat.scale.setScalar(size);
  const ribs = [
    [-2.19, 0.018, 0.81],
    [-1.86, 0.374, 0.55],
    [-1.36, 0.628, 0.446],
    [-0.65, 0.739, 0.407],
    [0.27, 0.749, 0.401],
    [1.09, 0.69, 0.424],
    [1.68, 0.47, 0.487],
    [2.19, 0.095, 0.691],
    [2.35, 0.025, 0.93],
  ];
  for (let i = 1; i < ribs.length; i++) {
    const [z0, x0, y0] = ribs[i - 1],
      [z1, x1, y1] = ribs[i];
    for (const sign of [-1, 1]) {
      let a = [0, -0.393, z0 * 0.84],
        b = [0, -0.393, z1 * 0.84];
      for (const [k, y, c] of [
        [0.68, 0.41, oak],
        [0.87, 0.63, wood],
        [0.94, 0.73, honey],
        [0.97, 0.8, blue],
        [1, 0.93, rust],
        [1, 1, edge],
      ]) {
        const l = [
            x0 * k * sign,
            -0.393 + (y0 + 0.393) * y,
            z0 * (0.84 + 0.16 * y),
          ],
          u = [
            x1 * k * sign,
            -0.393 + (y1 + 0.393) * y,
            z1 * (0.84 + 0.16 * y),
          ];
        faces(g, c, [a, b, l, l, b, u]);
        a = l;
        b = u;
      }
      rod(g, honey, a, b, 0.048);
      const d = [x0 * 0.94 * sign, 0.22, z0 * 0.954],
        e = [x1 * 0.94 * sign, 0.22, z1 * 0.954];
      faces(g, oak, [a, b, e, e, d, a]);
      faces(g, "#be804c", [
        d,
        e,
        [0, 0.22, z1 * 0.954],
        [0, 0.22, z0 * 0.954],
        d,
        [0, 0.22, z1 * 0.954],
      ]);
      rod(g, oak, [0, 0.223, z0 * 0.954], d, 0.009);
    }
  }
  for (const k of [-1, 1]) {
    box(g, honey, 0, 0.344, k * 1.19, 1.24, 0.086, 0.32);
    egg(g, linen, k * 0.325, 0.285, 1.855, 0.056, 0.089, 0.133, true);
    egg(g, blue, k * 0.357, 0.287, 1.864, 0.047, 0.068, 0.071);
  }
  line(
    g,
    wood,
    [
      [0, 0.57, -2.085],
      [0, 1.176, -2.235],
      [0, 1.304, -2.08],
      [0, 1.235, -1.93],
    ],
    0.113,
    0.041,
  );
  coil(g, 0, 0.25, -0.805, 0.213);
  for (const k of [-1, 1]) {
    for (const z of [-1.19, 1.19]) {
      cylinder(g, edge, k * 0.49, 0.391, z, 0.032, 0.017, 0.032, 7);
      rod(g, oak, [k * 0.508, 0.241, z], [k * 0.554, 0.324, z], 0.036);
    }
    for (const [z, w, h] of ribs.slice(2, -2)) {
      egg(g, edge, k * (w + 0.01), h - 0.078, z * 0.98, 0.023);
    }
  }
  if (sail) {
    for (let j = 0; j < 4; j++)
      cylinder(g, honey, 0, 0.48 + 0.041 * j, 0, 0.11, 0.031);
    for (let i = 0; i <= 9; i++) {
      const point = (l) => [
        (i / 9 - 0.5) * (2.9 - l * 0.062),
        3.4 - l * 0.269,
        0.408 * sin((l * pi) / 8) + 0.05 * l + 0.011,
      ];
      rod(g, oak, point(0), [point(0)[0], 3.486, 0], 0.019);
      for (let j = 0; j < 8; j++)
        rod(g, "#d59c61", point(j), point(j + 1), 0.009, 0.009, 4);
    }
    cylinder(g, wood, 0, 2, 0, 0.083, 3.8, 0.047);
    cylinder(g, edge, 0, 3.85, 0, 0.104, 0.114);
    rod(g, wood, [-1.75, 3.42, 0], [1.75, 3.42, 0], 0.045);
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 8; j++) {
        const p = (k, l) => [
          (k / 9 - 0.5) * (2.9 - l * 0.062),
          3.4 - l * 0.269,
          0.408 * sin((l * pi) / 8) + 0.05 * l,
        ];
        faces(g, [rust, linen, linen][i % 3], [
          p(i, j),
          p(i + 1, j),
          p(i, j + 1),
          p(i, j + 1),
          p(i + 1, j),
          p(i + 1, j + 1),
        ]);
      }
    for (let a of [-1, 1]) {
      rod(g, oak, [0, 3.74, 0], [0, 0.651, a * 2.11], 0.014);
      rod(g, oak, [1.45 * a, 3.42, 0], [0.64 * a, 0.41, -0.98], 0.014);
      rod(g, oak, [1.203 * a, 1.248, 0.4], [0.56 * a, 0.41, 1.24], 0.014);
    }
    faces(g, rust, [
      [0, 3.71, 0],
      [0, 3.48, 0],
      [0, 3.61, -0.89],
    ]);
  } else
    for (let a of [-1, 1]) {
      rod(g, oak, [0.48 * a, 0.39, -1.55], [0.49 * a, 0.394, 0.87], 0.024);
      box(g, edge, 0.49 * a, 0.395, 1.09, 0.122, 0.045, 0.58);
    }
  batch(g);
  return boat;
}
export function floatBoat(g, t) {
  const { x, z } = g.position,
    a = g.rotation.y;
  const h = (u, v) =>
    wave(x + u * cos(a) + v * sin(a), z - u * sin(a) + v * cos(a), t);
  g.position.y = (h(0, 0) * 2 + h(0, -1) + h(0, 1)) / 4;
  g.rotation.order = "YXZ";
  g.rotation.z = (h(0.5, 0) - h(-0.5, 0)) * 0.59;
  g.rotation.x = (h(0, -1) - h(0, 1)) * 0.43;
}
// A small lateen sail clears the courier's head at the tiller. Keep this
// separate from the hull so boarding and lowering the sail can blend.
export function rigSkiff(hull) {
  const rig = group(hull, 0, 0.22, 1.06);
  const mast = group(rig);
  cylinder(mast, oak, 0, 1.42, 0, 0.052, 2.84, 0.031);
  cylinder(mast, edge, 0, 2.84, 0, 0.065, 0.094);
  for (let i = 0; i < 3; i++)
    cylinder(mast, honey, 0, 0.2 + i * 0.054, 0, 0.066, 0.035);
  batch(mast);
  const yard = group(rig, 0, 0, 0.029);
  rod(yard, wood, [-1.13, 1.49, 0], [0.872, 3.266, 0], 0.032);
  for (let i = 0; i < 10; i++) {
    const point = (i, f) => {
      const u = i / 10;
      return [
        -1.023 + u * 1.831,
        1.591 + 1.596 * u * f,
        0.232 * sin(f * pi) * sin(pi * u * 0.76),
      ];
    };
    for (let j = 0; j < 6; j++) {
      const u = j / 6,
        v = (j + 1) / 6;
      faces(yard, i % 3 ? linen : rust, [
        point(i, u),
        point(i + 1, u),
        point(i + 1, v),
        point(i + 1, v),
        point(i, v),
        point(i, u),
      ]);
    }
  }
  rod(yard, honey, [-1.03, 1.588, 0], [0.818, 1.588, 0], 0.023);
  faces(yard, rust, [
    [0.827, 3.241, 0],
    [0.782, 3.04, 0],
    [1.362, 3.122, 0.16],
  ]);
  batch(yard);
  let raised = 0;
  return (t, dt, aboard) => {
    raised = clamp(raised + (aboard ? dt : -dt) * 1.8, 0, 1);
    rig.visible = raised > 0;
    rig.scale.y = Math.max(0.001, raised * raised * (3 - 2 * raised));
    yard.rotation.y = 0.423 + 0.081 * sin(t * 2);
  };
}
