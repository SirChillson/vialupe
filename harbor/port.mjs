import {quay,buildings,olives,cypresses,spring as court,orchard,atBar} from "./town.mjs";
import {pave} from "./paving.mjs";
import {column,standard,sanctuary,garden,barrel,blossom as flowers,olive as tree,cypress,joinery,canopy,coil} from "./craft.mjs";
import { worksites } from "./worksites.mjs";
import { market } from "./market.mjs";
import * as T from "three";
import {
  group,V,
  box,
  egg,
  profile,
  cylinder,
  faces,
  rod,
  line,
  batch,
  pi,
  tau,
  sin,
  cos,
  dice,
  shadow,
  mesh,
} from "./shapes.mjs";
import { mosaic, frieze, grain } from "./decoration.mjs";
import { citizen } from "./citizen.mjs";
import { ship, ocean, floatBoat, rigSkiff } from "./tide.mjs";
import { residents, fixtures } from "./stories.mjs";
import { pier } from "./travel.mjs";
import { pathfinder, shortestTurn } from "./navigation.mjs";
const sand = "#ebc899",
  red = "#b73d29",
  terra = "#ca603b",
  cream = "#fff0c6",
  oak = "#70402b",
  honey = "#bd7b44",
  wood = "#975731",
  dark = "#45281f",
  slate = "#2e3b40",
  gold = "#e4a039",
  olive = "#879038",
  rnd = dice(16);
function choice(arr) {
  return arr[Math.floor(rnd() * arr.length)];
}
function pot(g, x, y, z, r) {
  const u = group(g, x, y, z, rnd() * tau);
  u.scale.setScalar(r);
  profile(
    u,
    choice([terra, "#dd8145", "#d89353"]),
    [
      [0, 0.48],
      [0.16, 0.53],
      [1.3, 1],
      [1.69, 0.98],
      [2.01, 0.51],
      [2.31, 0.5],
    ],
    13,
  );
  for (const [h, w, d] of [
    [0.19, 0.59, 0.12],
    [1.4, 1.014, 0.19],
    [1.65, 1, 0.052],
    [1.98, 0.62, 0.08],
    [2.32, 0.61, 0.137],
  ])
    cylinder(u, slate, 0, h, 0, w, d, w, 13);
  for(let j=0;j<13;j++){
    const q=group(u,0,1.4,0,j*tau/13);
    box(q,"#edb96f",0,0,1.004,.091,.091,.018).rotation.z=pi/4;
  }
  cylinder(u, dark, 0, 2.391, 0, 0.48, 0.01);
  for (const a of [-1, 1])
    line(
      u,
      terra,
      [
        [0.46 * a, 2.2, 0],
        [0.89 * a, 2.19, 0],
        [1.08 * a, 1.99, 0],
        [0.938 * a, 1.63, 0],
      ],
      0.095,
    );
}
function crate(g, x, y, z, r = 0.86) {
  const p = group(g, x, y, z, (rnd() - 0.5) * 0.32);
  box(p, oak, 0, r / 2, 0, r, r, r);
  for (let i = 0; i < 5; i++)
    box(p, honey, ((i - 2) * r) / 5, r, 0, r * 0.19, 0.026, r);
  for (let a = 0; a < 4; a++) {
    const f = group(p, 0, r / 2, 0, (a * pi) / 2);
    for (let i = 0; i < 5; i++)
      box(
        f,
        i % 2 ? wood : "#a56a37",
        ((i - 2) * r) / 5,
        0,
        0.505 * r,
        r * 0.19,
        r,
        0.023,
      );
    for (let i of [-1, 1]) {
      box(f, honey, i * 0.448 * r, 0, 0.528 * r, 0.084 * r, r, 0.05);
      box(f, honey, 0, 0.448 * r * i, 0.53 * r, 0.84 * r, 0.104 * r, 0.05);
    }
    for(const k of [-1,1])for(const l of [-1,1])
      egg(f,"#533a29",k*.448*r,l*.399*r,.528*r+.026,.025);
    box(f, honey, 0, 0, 0.547 * r, 0.09 * r, r * 1.08, 0.048).rotation.z = 0.78;
  }
}
function stall(g, fruit) {
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      cylinder(g, wood, a * 1.43, 1.233, b * 0.658, 0.052, 2.46);
  box(g, oak, 0, 0.418, 0, 2.92, 0.78, 1.36);
  for (let i = 0; i < 17; i++)
    box(
      g,
      i % 2 ? honey : "#b16b39",
      1.36 - 0.17 * i,
      0.43,
      0.687,
      0.158,
      0.78,
      0.036,
    );
  for (let a of [-1, 1]) box(g, honey, 0, 0.885, 0.667 * a, 3.01, 0.156, 0.056);
  canopy(g,fruit?"#cc8235":red);
  for(const a of [-1,1]){
    box(g,oak,1.29*a,.436,.733,.108,.83,.083);
    for(const y of [.156,.725])egg(g,gold,1.29*a,y,.789,.027);
    rod(g,oak,[a*1.43,1.86,.654],[a*.997,2.43,.661],.043);
  }
  rod(g, wood, [-1.86, 2.72, 0], [1.86, 2.72, 0], 0.063);
  for (let i = -1; i <= 1; i++) {
    const t = group(g, i * 0.918, 0.875, 0);
    t.rotation.x = 0.24;
    box(t, oak, 0, 0, 0, 0.895, 0.092, 1.272);
    for (let k of [-1, 1])
      box(t, honey, k * 0.427, 0.023, 0, 0.061, 0.19, 1.29);
    if (fruit) {
      for (let a = 0; a < 40; a++)
        egg(
          t,
          choice(
            [
              ["#a5ac3d", "#708923"],
              ["#ce542a", "#e89729"],
              ["#623058", "#843962"],
            ][i + 1],
          ),
          rnd() * 0.66 - 0.33,
          0.1 + rnd() * 0.123,
          rnd() - 0.5,
          0.104,
        );
    } else
      for (let k = 0; k < 4; k++) {
        const f = group(t, 0, 0.106, 0.406 - 0.274 * k, rnd() * 0.27);
        egg(
          f,
          k % 2 ? "#85b7be" : "#5e8e9a",
          -0.054,
          0,
          0,
          0.327,
          0.084,
          0.106,
          true,
        );
        egg(f, slate, -0.237, 0.071, 0.012, 0.027);
        egg(f,"#dcebd0",-.24,.067,.013,.041,.011,.041);
        rod(f,"#d1e6d7",[-.162,.078,.049],[.156,.066,.028],.01);
        for(const a of [-1,1])faces(f,"#435e6e",[[-.12,.064,.041*a],[.014,.044,.161*a],[.038,.019,.063*a]]);
        faces(f, "#68939d", [
          [0.146, 0, 0],
          [0.403, 0.012, -0.141],
          [0.403, 0.015, 0.145],
        ]);
      }
  }
}
function house(g,w,h,d,index=0){
  joinery(g,w,h,d,index);
  const base=["#a84930","#486c6a","#bd7841","#994c37"][index%4];
  box(g,choice(["#f5d49f","#f3dcb8","#e9be92","#efca9d"]), 0, h / 2, 0, w, h, d);
  box(g,base, 0, 0.57, 0, w + 0.048, 1.14, d + 0.047);
  for (const y of [0.17, 1.11, 1.24, h - 0.1])
    box(
      g,
      y === 0.17 ? sand : y === 1.24 ? base : cream,
      0,
      y,
      0,
      w + 0.145,
      y === 0.17 ? 0.34 : 0.089,
      d + 0.145,
    );
  for (const k of [-1, 1]) {
    for (let j = 0; j < Math.floor(h/.482); j++)
      box(
        g,
        j % 2 ? cream : sand,
        k * (w / 2 - 0.154),
        0.24 + j * 0.482,
        d * 0.5,
        0.39,
        0.468,
        0.23,
      );
  }
  const mid = -Math.min(w*.195,w/2-1.36);
  const door = group(g, mid, 0, d / 2);
  box(door, dark, 0, 1.5, 0.026, 1.95, 2.95, 0.089);
  for (let j = -4; j <= 4; j++)
    box(
      door,
      j % 2 ? wood : "#91502e",
      j * 0.202,
      1.59,
      0.093,
      0.192,
      2.71,
      0.055,
    );
  for (let k of [-1, 1]) {
    box(door, cream, k * 0.999, 1.62, 0.147, 0.254, 2.94, 0.33);
    box(door, oak, 0, 1.64 + 0.822 * k, 0.133, 1.78, 0.123, 0.055);
    egg(door, gold, k * 0.197, 1.552, 0.162, 0.082);
  }
  box(door, cream, 0, 3.06, 0.142, 2.429, 0.32, 0.42);
  for (let i = 0; i < 3; i++)
    box(
      door,
      i % 2 ? sand : cream,
      0,
      0.085 + 0.17 * i,
      0.517 - i * 0.166,
      3.19 - i * 0.22,
      0.17,
      1.141 - 0.33 * i,
    );
  if(index===0){
  rod(door, oak, [1.18, 2.84, 0.09], [1.18, 2.84, 1.15], 0.049);
  line(
    door,
    gold,
    [
      [1.18, 2.84, 1.1],
      [1.18, 2.14, 1.1],
      [1.18, 2.14, 0.34],
      [1.18, 2.84, 0.34],
    ],
    0.028,
  );
  for (let k of [-1, 1]) {
    const z = 0.722 + 0.38 * k;
    for (let s of [-1, 1])
      rod(door, gold, [1.18, 2.13, z], [1.18, 1.772, z + s * 0.138], 0.014);
    cylinder(door, gold, 1.18, 1.761, z, 0.105, 0.05, 0.176);
  }
  }
  for (const a of [-1, 1]) {
    const ridge = d * 0.22;
    faces(g, sand, [
      [(w / 2) * a, h, -d / 2],
      [(w / 2) * a, h, d / 2],
      [(w / 2) * a, h + ridge, 0],
    ]);
    // Set the two pitches out from a single ridge. The curved tiles
    // overhang the backing at the eave, so their end caps cannot fight it.
    const pitch = Math.atan2(ridge, d / 2);
    const length = d * 0.59;
    const roof = group(
      g,
      0,
      h + ridge - length * 0.5 * sin(pitch),
      length * 0.5 * cos(pitch) * a,
    );
    roof.rotation.x = pitch * a;
    box(roof, "#923f29", 0, 0, 0.014 * a, w + 0.53, 0.166, length - 0.056);
    const n = Math.floor((w + 0.53) / 0.348);
    for (let i = 0; i <= n; i++)
      cylinder(
        roof,
        choice([terra, "#db7444", "#ce5833"]),
        -w / 2 - 0.26 + (i * (w + 0.52)) / n,
        0.08,
        0,
        0.131,
        length,
        0.134,
        7,
      ).rotation.x = pi / 2;
    for(let j=0;j<n;j++){
      const x=(j+.5)*(w+.52)/n-w/2-.26;
      for(let k=-2;k<=2;k++)
        box(roof,choice(["#c45835","#b64c2d","#c5623d"]),x,.094,length*.195*k,.245,.038,.193*length);
    }
    for (let j = 1; j < 6; j++)
      box(
        roof,
        "#b44e30",
        0,
        0.093,
        d * 0.102 * (j - 3),
        w + 0.61,
        0.073,
        0.048,
      );
  }
  cylinder(
    g,
    terra,
    0,
    h + d * 0.22 + 0.132,
    0,
    0.163,
    w + 0.91,
    0.163,
    10,
  ).rotation.z = pi / 2;
}
function fountain(g) {
  for (const [y, r, h, c] of [
    [0.13, 1.592, 0.26, sand],
    [0.414, 1.417, 0.473, "#e8c38f"],
    [0.669, 1.509, 0.148, cream],
    [0.75, 1.319, 0.029, "#409c99"],
    [0.943, 0.324, 0.51, sand],
    [1.34, 0.266, 0.38, cream],
    [1.55, 0.714, 0.111, sand],
    [1.612, 0.614, 0.031, "#53b8b5"],
    [1.716, 0.143, 0.21, cream],
  ])
    cylinder(g, c, 0, y, 0, r, h, r, 22);
  for (let i = 0; i < 22; i++) {
    const t = group(g, 0, 0, 0, (i * tau) / 22);
    box(t, i % 2 ? "#f7d69c" : "#f8dfb7", 0, 0.69, 1.412, 0.411, 0.138, 0.241);
    box(t,"#306461",0,.459,1.403,.209,.209,.037).rotation.z=pi/4;
    egg(t,"#db9e5c",0,.458,1.432,.072,.072,.027);
    const r=.48+rnd()*.72;
    cylinder(t,"#ffe094",0,.769,r,.039,.009,.039,7);
  }
}
export function port(scene) {
  const fixed = group(scene),
    backdrop = group(scene),
    blocks = [],
    talk = [],
    occluders = [];
  const wet = ocean(scene),
    boat = ship(scene, -9.85, -1.5, -pi / 2);
  const rig = rigSkiff(boat);
  const longship = ship(scene, -10.7, -7.56, -0.43, 1.58, true);
  const sails = [
    longship,
    ship(scene, -21, -10, 1.48, 1.31, true),
    ship(scene, -18, 20, 1.97, 1.8, true),
    ship(scene, -35, 1, 0.5, 1.45, true),
  ];
  const ao = (x, z, w, d) => shadow(scene, x, 0.013, z, w, d);
  const targets = new Map();
  function register(id, root, info, verbs, extra = {}) {
    const point = [root.position.x, root.position.z];
    const target = { id, root, point, verbs, ...info, ...extra };
    targets.set(id, target);
    root.userData.targetId = id;
    return target;
  }
  register("boat", boat, fixtures.boat, ["board"], { landing: pier });
  function tag(kind, root, extra = {}) {
    const info = fixtures[kind];
    const id = info.verb ? kind : kind + "-" + targets.size;
    return register(id, root, info, info.verb ? ["inspect"] : [], {
      kind,
      ...extra,
    });
  }
  function part(kind, x, z, yaw, paint, w, d) {
    const g = group(scene, x, 0, z, yaw);
    paint(g);
    batch(g);
    const bounds = new T.Box3().setFromObject(g);
    const target = tag(kind, g, { w, d, yaw, bounds });
    occluders.push(target);
    if (w) {
      blocks.push([x, z, w, d]);
      ao(x, z, w * 3, (d || w) * 3);
    }
    return g;
  }
  const {west,east,north,south}=quay;
  const street=pave(scene);
  grain(street.material);
  box(fixed,"#ac8863",(west+east)/2,-.816,(north+south)/2,east-west,1.582,south-north);
  for (let i = north; i < south; i++) {
    box(fixed,cream,-5.474,-.145,i+.5,.372,.318,.98);
    for(let j=0;j<3;j++)
      box(fixed,j?"#977757":"#c59969",-5.493,-.526-j*.48,i+.494,.272,.461,.973);
  }
  for (let i = 0; i < 13; i++)
    box(
      fixed,
      choice([wood, honey, "#aa6d3b"]),
      -5.671 - i * 0.348,
      -0.091,
      -3.6,
      0.331,
      0.182,
      2.26,
    );
  for(let i=1;i<13;i++)for(const side of [-1,1]){
    const x=-5.671-i*.348;
    cylinder(fixed,"#504138",x,.001,-3.6+side*.817,.025,.011,.025,6);
    box(fixed,"#905931",x+.09,.002,-3.6+side*.46,.011,.005,.26+rnd()*.63);
  }
  coil(fixed,-6.94,.022,-4.32,.217);
  for (let x of [-6.25, -8.234, -9.862])
    for (let z of [-4.72, -2.48]) {
      cylinder(fixed, oak, x, -0.619, z, 0.153, 2.24);
      cylinder(fixed,"#b98550",x,.506,z,.133,.015,.133,10);
      cylinder(fixed,wood,x,.523,z,.065,.019,.065,8);
      for (let k = 0; k < 4; k++)
        cylinder(fixed, "#d7aa6b", x, 0.245 + 0.045 * k, z, 0.163, 0.037);
      blocks.push([x, z, 0.335]);
    }
  tag("mosaic",mosaic(scene,2.189,1.484));
  for(const [index,[x,z,w,h,d,turn]] of buildings.entries()){
    const across=Math.abs(turn)===1;
    const u=part("house",x,z,turn*pi/2,(g)=>house(g,w,h,d,index),
      (across?d:w)/2+.25,(across?w:d)/2+.25);
    if(index%4===0)frieze(u,w*.201,2.34,d/2+.019,w*.415);
    // Steps are set out from the local façade, including rotated houses.
    const step=u.localToWorld(V(-Math.min(w*.195,w/2-1.36),0,d/2+.53));
    blocks.push([step.x,step.z,across?.82:1.84,across?1.84:.82]);
  }
  part("fish",-3.978,1.411,1.22,g=>stall(g,false),1.364,1.956);
  part("fruit",...orchard,-2.98,g=>stall(g,true),1.96,1.26);
  for(const [x,z,r] of olives)part("tree",x,z,0,g=>tree(g,0,0,r),.651);
  for(const [x,z] of cypresses)part("cypress",x,z,0,g=>cypress(g,4.2+rnd()*1.9),.46);
  // An open colonnade frames the customs house. Blue standards lead off
  // the inland square and repeat the wings on Hermes's keystone.
  for(const x of [4.65,7.98]){
    part("column",x,-4.73,0,g=>column(g,0,0),.7);
  }
  for(const z of [-4.39,-8.73,-12.1])for(const k of [-1,1])
    part("banner",court[0]+k*2.53,z,0,g=>standard(g,-k),.449);
  part("temple",court[0],-19.36,0,sanctuary,4,.68);
  for(const [x,z] of [[-1.04,-15.1],[-2.9,-12],[-1.1,12.4],[-2.39,17.4],[29.1,16.7],[14.5,-21.1],[28.24,-20.54]])
    garden(group(fixed,x,0,z),2.22,1.72);
  for(const [x,z,r,bloom] of [
    [-4.874,3.54,.4,true],[-3.51,3.33,.277],[-4.76,-.772,.31],
    [.364,-5.54,.38,true],[.945,-5.49,.249],[4.9,-5.31,.322],
    [7.61,-5.32,.399,true],[8.72,-6.29,.367],[10.88,-17.19,.31,true],
    [5.78,3.13,.395,true],[5.03,3.12,.282],[7.48,3.03,.276],
    [9.85,6.72,.45,true],[.111,7.67,.43,true],[-.58,7.75,.29],
    [11.01,-15.38,.363,true],[17.97,-15.43,.41,true],
    [20.182,-1.674,.45,true],[21.01,-1.76,.28],[16.94,5.16,.366,true],
    [23.63,12.18,.464,true],[24.44,12.28,.359],[17.77,14.02,.314],
    [26.18,6.2,.4,true],[26.175,6.91,.234],[24.48,1.06,.48],
    [26.43,-6.63,.315,true],[16.41,16.17,.412,true],[8.127,14.32,.424],
    [4.1,12.32,.399,true],[1.395,12.41,.314],[16.71,-18.42,.34],
  ]){
   part(bloom?"flowers":"pot",x,z,0,g=>{
     pot(g,0,0,0,r);
     if(bloom)flowers(g,0,r*2.31,0,r*2.91);
   },r+.19);
  }
  for(const [x,z,count] of [
    [-4.232,-6.282,2],[-3.138,-6.383,1],[-4.675,-5.34,1],[-4.581,-1.624,1],
    [-3.55,4.629,2],[6.17,-5.28,1],[7.21,-10.83,2],[6.19,-10.94,1],
    [18.98,9.316,1],[18.94,8.29,1],[26.34,-2.8,2],[14.33,14.12,1]
  ])part("crate",x,z,0,g=>{
    for(let i=0;i<count;i++)crate(g,0,i*.876,0);
    if(count===1)coil(g,0,.893,0,.215);
  },.714,.714);
  for(const [x,z] of [[-2.12,-6.335],[-2.59,-5.44],[-3.9,5.69],[6.011,-11.92],[7.385,-11.95],[18.93,12.74],[18.89,13.61],[23.14,13.28],[2.57,12.223],[25.92,-1.45]])
    part("barrel",x,z,0,g=>barrel(g,0,0),.66);
  const [fx,fz]=court;

  const spring = group(scene, fx, 0, fz);
  fountain(spring);
  blocks.push([fx, fz, 1.799]);
  ao(fx, fz, 5.15);
  for (const [y,r] of [[.301,1.431],[.585,1.437],[1.152,.35],[1.478,.44],[1.604,.719]])
    cylinder(spring,"#bb8043",0,y,0,r,.044,r,24);
  const drops = [];
  const finial = group(spring, 0, 1.688, 0, -0.831);
  // Bronze dolphin balanced on its tail.
  const bronze = "#347c74",
    patina = "#65aca0";
  line(
    finial,
    bronze,
    [
      [0.146, 0.02, -0.19],
      [0.096, 0.198, -0.22],
      [0, 0.391, -0.198],
      [-0.06, 0.516, -0.036],
      [-0.07, 0.522, 0.164],
      [-0.048, 0.424, 0.28],
    ],
    0.088,
    0.161,
  );
  egg(finial, bronze, -0.069, 0.447, 0.279, 0.153, 0.147, 0.181, true);
  rod(
    finial,
    patina,
    [-0.062, 0.408, 0.303],
    [-0.059, 0.314, 0.547],
    0.081,
    0.037,
  );
  for (let a of [-1, 1]) {
    egg(finial, gold, a * 0.123 - 0.059, 0.454, 0.342, 0.018);
    faces(finial, bronze, [
      [a * 0.096 - 0.059, 0.491, 0.2],
      [a * 0.351, 0.321, -0.048],
      [a * 0.101, 0.428, 0.015],
    ]);
  }
  faces(finial, bronze, [
    [-0.067, 0.562, 0.164],
    [0, 0.801, -0.213],
    [-0.045, 0.572, -0.113],
  ]);
  for (let i = 0; i < 8; i++) {
    const stream = group(spring, 0, 0, 0, (tau * i) / 8);
    line(
      stream,
      "#9be8e4",
      Array.from({ length: 9 }, (_, j) => [
        0,
        1.632 - 0.873 * (j / 8) ** 2,
        0.631 + (0.487 * j) / 8,
      ]),
      0.027,
      0.014,
    );
    for (let j = 0; j < 3; j++) {
      const t = (i * tau) / 8 + j * 0.07;
      const m = mesh(
        scene,
        new T.IcosahedronGeometry(0.045, 0),
        new T.MeshBasicMaterial({ color: "#d4ffef" }),
        fx + sin(t) * 1.118,
        0.768,
        fz + cos(t) * 1.118,
      );
      drops.push(m);
    }
  }
  batch(spring);
  const water = tag("fountain", spring, {
    bounds: new T.Box3().setFromObject(spring),
  });
  occluders.push(water);
  // Distant headlands beyond the navigable bay
  for (let i = 0; i < 72; i++) {
    const t = (i * tau) / 72,
      r = 49 + rnd() * 7;
    const x = r * cos(t),
      z = r * sin(t),
      h = 3 + rnd() * 9;
    egg(backdrop, choice(["#778166", "#b4a173", "#868454"]), x, -1, z, 8, h, 9);
  }
  for (const [x, z] of [
    [-28, -17],
    [-31, 23],
    [37, -20],
    [38, 17],
    [-7, 29],
    [4, -30],
  ]) {
    egg(backdrop, "#b0976f", x, -1.6, z, 7.39, 3.26, 6, true);
    for (let i = 0; i < 9; i++)
      egg(
        backdrop,
        choice(["#65723e", "#4a5b3b", "#576631"]),
        x + rnd() * 6 - 3,
        1.83,
        z + rnd() * 5 - 2.5,
        0.41,
        2 + rnd() * 2,
        0.453,
        true,
      );
  }
  // The neighbouring insulae rise past the playable streets.
  for(const side of [-1,1])for(let j=0;j<7;j++){
    const x=-1.61+5.88*j,z=side===1?23.34:-25.3;
    skyline(x,z);
    if(side===1)skyline(36.36,j*6-19.55);
  }
  function skyline(x,z){
    const h=3.4+3.42*rnd();
    box(backdrop,choice([cream,sand,"#d39b79"]),x,h*.5,z,5.68,h,5.77);
    for(const a of [-1,1]){
      box(backdrop,terra,x,h+.39,z+a*1.5,5.85,.225,3.23).rotation.x=a*.31;
      for(let k=-1;k<2;k++){
        box(backdrop,"#694a32",x+1.35*k,h-1.3,z+2.89*a,.62,1,.12);
        box(backdrop,"#694a32",x+2.86*a,h-1.3,z+1.35*k,.12,1,.62);
      }
    }
  }
  for(let i=0;i<3;i++){
    const along=i===2,n=along?south-north:east-west;
    for(let j=0;j<n;j++){
      const x=along?east-.036:west+j+.5,z=along?north+j+.5:(i?south-.04:north+.04);
      box(fixed,"#c1976c",x,.31,z,along?.24:.99,.65,along?.99:.24);
      box(fixed,cream,x,.665,z,along?.31:.989,.113,along?.989:.31);
    }
  }
  batch(backdrop);
  batch(fixed);
  grain(fixed.children[0].material);
  function local(x, z, yaw, name, config, walk = 0) {
    const npc = citizen(scene, { outfit: 1, ...config });
    npc.root.position.set(x, 0, z);
    npc.root.rotation.y = yaw;
    const obj = register(name, npc.root, residents[name], ["talk"], {
      ...npc,
      name,
      x,
      z,
      yaw,
      walk,
      phase: rnd() * 6,
    });
    talk.push(obj);
    if (!walk && !["Nikos", "Bion", "Ione", "Damaris"].includes(name))
      blocks.push([x, z, 0.414]);
    return obj;
  }
  local(-2.363, 1.7, 1.419, "Thaleia", {
    form: 1,
    build: 2,
    face: 1,
    style: 2,
    cloth: 3,
    scarf: 1,
    outfit: 3,
    shoes: 2,
  });
  local(4.11, -2.38, -1.94, "Doros", {
    build: 0,
    face: 3,
    style: 4,
    beard: 1,
    hair: 1,
    cloth: 1,
    outfit: 4,
  });
  local(-5.013, -4.719, 0.9, "Nikos", {
    skin: 2,
    face: 2,
    beard: 2,
    style: 1,
    cloth: 4,
    shoes: 1,
  });
  local(6.3, -4.28, -0.277, "Lysias", {
    build: 2,
    face: 2,
    skin: 3,
    style: 1,
    beard: 3,
    scarf: 2,
    outfit: 2,
    shoes: 1,
  });
  local(15.46, 7.11, -2.479, "Ione", {
    form: 1,
    style: 5,
    skin: 4,
    cloth: 7,
    scarf: 4,
    outfit: 3,
  });
  local(16.427, -1.19, -1.64, "Myrto", {
    form: 1,
    face: 3,
    style: 2,
    hair: 4,
    cloth: 5,
    outfit: 4,
    shoes: 2,
  });
  local(
    -0.834,
    -3.6,
    1.55,
    "Bion",
    { beard: 2, hair: 2, build: 0, cloth: 2 },
    0,
  );
  local(
    1.82,
    8.97,
    1.55,
    "Kore",
    { style: 3, hair: 1, skin: 3, form: 1, cloth: 6, face: 1, shoes: 2 },
    1.85,
  );
  local(...atBar(.04,.81),pi, "Damaris", {
    form: 1,
    build: 2,
    style: 4,
    hair: 4,
    skin: 2,
    cloth: 3,
    scarf: 1,
    outfit: 4,
  });

  const ritual = market(scene, blocks, occluders, register, targets);
  const kitten = group(scene, -2.4, 0, 3.326, 0.383);
  egg(kitten, "#c06427", 0, 0.196, 0, 0.114, 0.115, 0.262, true);
  for (const a of [-1, 1]) {
    for (let k of [-1, 1])
      rod(
        kitten,
        "#e99550",
        [0.066 * a, 0.174, 0.147 * k],
        [0.072 * a, 0.012, 0.158 * k],
        0.046,
        0.031,
      );
  }
  line(
    kitten,
    "#b75520",
    [
      [0, 0.2, -0.199],
      [0, 0.247, -0.399],
      [0.057, 0.473, -0.458],
      [0.142, 0.482, -0.421],
    ],
    0.038,
    0.027,
  );
  batch(kitten);
  const catHead = group(kitten, 0, 0.305, 0.177);
  egg(catHead, "#e88b34", 0, 0.023, 0.019, 0.118, 0.112, 0.111, true);
  for (const a of [-1, 1]) {
    cylinder(
      catHead,
      a > 0 ? "#c66527" : "#468098",
      a * 0.071,
      0.126,
      0,
      0.053,
      0.119,
      0.003,
      5,
    );
    egg(
      catHead,
      "#f7c284",
      a * 0.029,
      -0.008,
      0.118,
      0.042,
      0.037,
      0.031,
      true,
    );
    egg(catHead, "#ffe986", a * 0.049, 0.039, 0.111, 0.022, 0.024, 0.012, true);
    egg(catHead, slate, a * 0.049, 0.039, 0.121, 0.009, 0.023, 0.005, true);
    for (const j of [-1, 1])
      rod(
        catHead,
        "#ebddae",
        [a * 0.034, -0.015, 0.143],
        [a * 0.152, j * 0.021, 0.175],
        0.002,
      );
  }
  egg(catHead, "#723b33", 0, 0.007, 0.15, 0.017, 0.012, 0.009);
  batch(catHead);
  const stolen = group(catHead);
  egg(stolen, "#94b2b0", 0.019, -0.052, 0.133, 0.184, 0.049, 0.048, true);
  egg(stolen, slate, -0.107, -0.039, 0.167, 0.009);
  for (const a of [-1, 1])
    egg(
      stolen,
      "#50808c",
      0.197,
      -0.052 + 0.025 * a,
      0.132,
      0.048,
      0.027,
      0.013,
    ).rotation.z = a * 0.65;
  batch(stolen);

  talk.push(
    register("cat", kitten, residents.cat, ["talk", "pet"], {
      height: 0.51,
      reach: 0.79,
      yaw: 0.383,
    }),
  );
  blocks.push([-2.4, 3.326, 0.36]);
  const sites = worksites(scene, register, targets, blocks);
  const cat = targets.get("cat");
  cat.z = 3.326;
  cat.animate = (t) => {
    const fed = sites.fed;
    stolen.visible = !fed;
    catHead.rotation.x = fed ? 0.46 + 0.14 * sin(t * 5) : 0.07 * cos(t * 2);
  };

  return {
    sites,
    boat,
    talk,
    targets,
    occluders,
    ritual,
    nav: pathfinder(blocks),
    animate(t, dt, speed, aboard, focus, player) {
      rig(t, dt, aboard);
      for (const b of [boat, ...sails]) floatBoat(b, t);
      wet(t, boat, speed);
      for (const [i, m] of drops.entries())
        m.position.y = 0.743 + 0.134 * Math.abs(sin(t * 4.48 + i));
      for (const n of talk) {
        if (n.directed) continue;
        const pos = n.root.position,
          prev = pos.x;
        const held = n.id === focus;
        const near = Math.hypot(player.x - pos.x, player.z - pos.z);
        let heading = n === cat && sites.fed ? 1.376 : n.yaw;
        if (n.walk) {
          if (!held) {
            const x = n.x + n.walk * sin((n.phase + dt) * 0.543);
            const gap = Math.hypot(player.x - x, player.z - pos.z);
            if (gap > 0.63 || gap > near || !n.started) {
              n.phase += dt;
              pos.x = x;
              n.started = true;
            }
          }
          n.point[0] = pos.x;
          heading = (pi / 2) * Math.tanh(12 * cos(n.phase * 0.543));
        }
        if (held && near < 2.7)
          heading = Math.atan2(player.x - pos.x, player.z - pos.z);
        n.root.rotation.y +=
          shortestTurn(n.root.rotation.y, heading) * (1 - Math.exp(-10 * dt));
        n.animate?.(t + n.z, dt, Math.abs(prev - pos.x), false, n.greet > t);
      }
    },
  };
}
