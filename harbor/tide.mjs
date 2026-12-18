import { hang } from "./wind.mjs";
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
// One shoal between each stretch of open water. Keep the stone
// centres and their shader wakes on the same course.
const spacing = 13.5,
  offset = -4.35;
const shader = {
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    clock: { value: 0 },
    reflection: { value: 1 },
    night: { value: 0 },
    stream: { value: 0 },
    wake: { value: new T.Vector4() },
  },
  vertexShader: `
 uniform float clock,night,stream;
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
  pos.z=tide(world.xz,clock)*mix(1.,.43,stream);world.y+=pos.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,
  fragmentShader: `
 uniform float clock,night,stream;
 uniform float reflection; uniform sampler2D tDiffuse;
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
  float bank=abs(p.x-75.-.45*sin(p.y*.36)-.32*cos(p.y*.68));
  float eddy=sin(p.y*1.23+p.x*.84)+.68*cos(.87*p.y-p.x*2.4);
  vec2 drift=p;
  // Advect small crests faster along the deep channel. Periodic terms
  // keep the motion bounded even on a long-running session.
  if(stream>.5)drift+=vec2(.143*sin(p.y*2.-t*1.4)+.12*eddy,.18*sin(p.x*2.-t*.7)+.08*eddy);
  float r=ripple(drift,t);
  if(stream>.5){
    float u=p.y-t*.76;
    r=.47*r+.31*sin(u*9.+eddy+.7*sin(p.x*3.8+t))+.36*sin(u*5.1+drift.x*4.2);
    N=normalize(mix(N,vec3(0.,1.,0.),.31));
  }
  N=normalize(N+vec3(.088*r,0.,.094*ripple(drift.yx,t*.8)));
  float grazing=pow(1.-max(dot(N,view),0.),3.);
  vec2 uv=reflected.xy/reflected.w;
  vec3 mirrored=mix(vec3(.57,.75,.79),vec3(.027,.058,.14),night);
  if(reflection>0.)mirrored=mix(mirrored,texture2D(tDiffuse,clamp(uv+.041*N.xz,0.002,.998)).rgb,reflection);
  float coast=-p.x-5.5+.97*smoothstep(21.,34.,abs(p.y+1.));
  float deep=smoothstep(.0,16.,coast+r+.7*sin(p.x*1.34+p.y));
  vec3 col=mix(vec3(.005,.364,.361),vec3(.003,.088,.16),deep)*(.92+.16*r+N.x*.29);
  if(stream>.5){
    float bed=sin(4.*p.x+sin(3.4*p.y))+cos(5.7*p.y+sin(7.*p.x));
    float shoal=smoothstep(1.08,3.06,bank+.19*bed+.23*eddy);
    col=mix(vec3(.006,.141,.174),vec3(.113,.418,.312),shoal)*(.88+.14*r+.14*eddy+.081*bed);
    float span=min(abs(p.y+28.),abs(p.y-26.));
    col*=.62+.38*smoothstep(1.48,2.74,span+.08*r);
  }
  col*=mix(vec3(1.),vec3(.12,.132,.237),night);
  col=mix(col,mirrored,.115+.17*stream+grazing*.61);
  float highlight=max(0.,dot(reflect(-view,N),normalize(vec3(-.46,.65,-.47))));
  col+=mix(vec3(1.,.89,.62),vec3(.43,.64,.95),night)*(pow(highlight,168.)*.28+pow(highlight,890.)*1.45);
  if(stream>.5){
    float flashes=smoothstep(1.03,1.32,r+.34*sin(p.x*3.5+2.4*p.y-t*1.6));
    col+=mix(vec3(.46,.58,.52),vec3(.16,.23,.39),night)*flashes;
  }
  vec2 d=p-wake.xy;
  float along=-dot(d,wake.zw);
  float across=abs(dot(d,vec2(-wake.w,wake.z)));
  float trace=abs(across-(.53+along*.31))+.11*r;
  float foam=(1.-smoothstep(.02,.24,trace))*smoothstep(-1.6,.3,along)*(1.-smoothstep(.2,5.,along))*length(wake.zw);
  foam+=1.-smoothstep(.04,.29,coast+.135*r+.08*sin(p.y*4.+t));
  if(stream>.5){
    foam=smoothstep(2.51,2.81,bank+.079*r)*(.48+.28*r+.17*eddy);
    float i=floor((p.y+${-offset})/${spacing}+.5);
    vec2 rock=vec2(75.+1.34*sin(i*4.+.3),i*${spacing}-${-offset});
    vec2 delta=p-rock;
    float radius=.44+.105*cos(i*3.72);
    float nose=length(delta*vec2(1.,1.24));
    float riffle=abs(nose-radius-.084*r);
    float v=delta.y;
    float trail=abs(abs(delta.x-.103*sin(v*3.+t)+.049*eddy)-radius-v*.122);
    foam+=.87*(1.-smoothstep(.012,.15,riffle));
    foam+=smoothstep(-.14,.32,v)*(1.-smoothstep(.31,2.37,v))*(1.-smoothstep(.03,.32,trail))*
       smoothstep(-.25,.71,r+sin(v*9.-t*5.)*.67);
    col*=.58+.42*smoothstep(.029,.67,nose-radius);
  }
  col=mix(col,mix(vec3(.78,.99,.94),vec3(.079,.159,.26),night),clamp(foam*.61,0.,.8));
  col=mix(col,mix(vec3(.67,.78,.74),vec3(.0144,.0284,.0802),night),smoothstep(21.,64.-16.*night,distance(cameraPosition,world)));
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
// Keep both surfaces visible over a long sight line. Only the nearby
// water renders a second camera. Distant reflections fade into sky.
function localMirror(m) {
  const render = m.onBeforeRender;
  m.onBeforeRender = function (...args) {
    if (this.material.uniforms.reflection.value > 0) render.apply(this, args);
  };
}
export function riverSurface(scene, night) {
  const bed = group(scene);
  for (let i = -4; i <= 4; i++) {
    const x = 75 + 1.34 * sin(i * 4 + 0.3),
      z = i * spacing + offset,
      r = 0.44 + 0.105 * cos(i * 3.72);
    const stone = group(bed, x, -0.53, z, i * 2.17);
    egg(stone, "#665e53", 0, -0.119, 0, r * 1.13, r * 0.91, r * 0.94, true);
    egg(
      stone,
      "#998770",
      -0.032,
      0.016,
      0.014,
      r * 0.89,
      r * 0.79,
      r * 0.73,
    ).rotation.z = 0.21;
    for (let j = 1; j <= 3; j++) {
      const a = j * 2.38;
      egg(
        stone,
        j % 2 ? "#635a4d" : "#807061",
        cos(a) * r * 1.31,
        -0.026,
        sin(a) * r * 1.31,
        r * 0.48,
        r * 0.39,
        r * 0.33,
      );
    }
  }
  batch(bed);
  const m = new Reflector(new T.PlaneGeometry(10, 152, 23, 336), {
    textureWidth: 576,
    textureHeight: 336,
    shader,
    clipBias: 0.001,
    multisample: 0,
  });
  localMirror(m);
  m.material.uniforms.stream.value = 1;
  m.material.uniforms.night = night;
  m.rotation.x = -pi / 2;
  m.position.set(75, -0.53, 0);
  scene.add(m);
  return m;
}
export function ocean(parent, night) {
  const sea = new Reflector(surface(), {
    textureWidth: 640,
    textureHeight: 384,
    shader,
    clipBias: 0.001,
    multisample: 0,
  });
  localMirror(sea);
  sea.material.uniforms.night = night;
  sea.rotation.x = -pi / 2;
  sea.position.set(-16, level, 0);
  sea.raycast = () => {};
  sea.geometry.computeBoundingSphere();
  parent.add(sea);
  return (t, boat, speed, player) => {
    sea.material.uniforms.reflection.value = clamp((41 - player.x) / 11, 0, 1);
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
  coil(g, 0, 0.242, -0.735, 0.213);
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
      if (a < 0) rod(g, oak, [0, 3.74, 0], [0, 0.651, a * 2.11], 0.014);
      rod(g, oak, [1.45 * a, 3.42, 0], [0.64 * a, 0.41, -0.98], 0.014);
      rod(g, oak, [1.203 * a, 1.248, 0.4], [0.56 * a, 0.41, 1.24], 0.014);
    }
    const pennant = group(g);
    const tipAt = (t, k) => [0, 3.61 + k * (1 - t), -0.89 * t];
    for (let i = 0; i < 10; i++) {
      const a = i / 10,
        b = (i + 1) / 10;
      faces(pennant, i === 1 ? linen : rust, [
        tipAt(a, 0.1),
        tipAt(b, 0.1),
        tipAt(a, -0.13),
        tipAt(a, -0.13),
        tipAt(b, 0.1),
        tipAt(b, -0.13),
      ]);
    }
    hang(pennant, (v) => v.z * 1.6);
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
  const flag = group(yard);
  const corner = (u, y) => [0.803 + 0.559 * u, 3.122 + (1 - u) * y, 0.036 * u];
  for (let i = 0; i < 8; i++) {
    const a = i / 8,
      b = (i + 1) / 8;
    faces(flag, rust, [
      corner(a, 0.091),
      corner(b, 0.091),
      corner(a, -0.082),
      corner(a, -0.082),
      corner(b, 0.091),
      corner(b, -0.082),
    ]);
  }
  hang(flag, (v) => Math.max(0, v.x - 0.803) * 1.9);
  batch(yard);
  let raised = 0;
  return (t, dt, aboard) => {
    raised = clamp(raised + (aboard ? dt : -dt) * 1.8, 0, 1);
    rig.visible = raised > 0;
    rig.scale.y = Math.max(0.001, raised * raised * (3 - 2 * raised));
    yard.rotation.y = 0.423 + 0.081 * sin(t * 2);
  };
}
