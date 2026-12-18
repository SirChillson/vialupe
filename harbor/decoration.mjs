import { breezeTime } from "./wind.mjs";
import * as T from "three";
import { mesh, pi, tau, dice } from "./shapes.mjs";
const ink = "#32303a",
  clay = "#9e422d",
  cream = "#f0d19b";
function art(w, h, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d");
  paint(c);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map: tex,
    transparent: true,
    roughness: 1,
    depthWrite: false,
  });
}
function figure(c, x, y, flip) {
  c.save();
  c.translate(x, y);
  c.scale(flip, 1);
  c.fillStyle = ink;
  c.strokeStyle = ink;
  c.lineWidth = 10;
  c.lineCap = "round";
  const path = new Path2D(
    "M -9 -55 L 13 -55 L 8 -15 L 26 8 L -21 8 L -8 -15 Z M -9 -54 L -6 -69 L 4 -69 L 4 -54 M -11 -68 Q -14 -86 9 -83 L 15 -71 L 11 -71 L 10 -64 Z",
  );
  c.fill(path);
  c.stroke(
    new Path2D(
      "M -8 5 L -18 35 L -39 54 L -32 56 M 11 4 L 29 22 L 27 56 L 36 56 M -6 -48 L -29 -37 L -33 -69 M 6 -48 L 31 -30 L 46 -50",
    ),
  );
  c.fill(
    new Path2D(
      "M 35 -70 L 35 -64 Q 8 -63 39 -25 L 33 -22 L 55 -22 L 49 -25 Q 80 -63 53 -64 L 53 -70 Z",
    ),
  );
  c.strokeStyle = cream;
  c.lineWidth = 2;
  c.stroke(new Path2D("M -18 3 L 20 3 M 31 -49 L 58 -49 M 5 -75 L 8 -75"));
  c.restore();
}
export function frieze(g, x, y, z, w) {
  const m = art(1024, 256, (c) => {
    c.fillStyle = clay;
    c.fillRect(0, 208, 1024, 46);
    c.fillStyle = cream;
    for (let i = 0; i < 20; i++) {
      c.save();
      c.translate(i * 52, 212);
      c.fill(
        new Path2D("M0 0 H47 V36 H12 V14 H31 V22 H21 V28 H38 V8 H7 V36 H0 Z"),
      );
      c.restore();
    }
    for (let i = 0; i < 7; i++) figure(c, 64 + i * 146, 123, i < 4 ? 1 : -1);
  });
  mesh(g, new T.PlaneGeometry(w, w / 4), m, x, y, z).castShadow = false;
}
export function mosaic(g, x, z) {
  const m = art(768, 768, (c) => {
    c.translate(384, 384);
    const disk = (r, color) => {
      c.fillStyle = color;
      c.beginPath();
      c.arc(0, 0, r, 0, tau);
      c.fill();
    };
    disk(382, clay);
    disk(373, cream);
    disk(364, clay);
    disk(293, cream);
    disk(281, clay);
    disk(274, cream);
    c.fillStyle = cream;
    for (let i = 0; i < 28; i++) {
      c.rotate(tau / 28);
      c.fill(
        new Path2D(
          "M -35 302 H 34 V 355 H -16 V 322 H 9 V 333 H -5 V 344 H 22 V 313 H -24 V 355 H -35 Z",
        ),
      );
    }
    for (let i = 0; i < 2; i++) {
      c.rotate(pi);
      c.fillStyle = "#344256";
      c.fill(
        new Path2D(
          "M -203 10 Q -137 -54 -70 -68 Q 30 -113 95 -58 L 147 -91 L 128 -51 Q 168 -47 217 40 Q 158 -8 66 -9 Q 49 25 2 34 L 17 -5 Q -70 7 -124 7 L -168 3 L -201 21 Z M 187 16 Q 230 -5 246 14 L 213 35 L 207 78 L 182 42 Z",
        ),
      );
      c.fillStyle = cream;
      c.fillRect(-137, -18, 9, 8);
      c.translate(0, 116);
    }
    c.resetTransform();
    const random = dice(53);
    for (let i = 0; i < 768; i += 8)
      for (let j = 0; j < 768; j += 8) {
        c.fillStyle = random() > 0.5 ? "#ffffff14" : "#602b0619";
        c.fillRect(i, j, 8, 8);
        c.fillStyle = "#9e83665c";
        c.fillRect(i, j, 1, 8);
        c.fillRect(i, j, 8, 1);
      }
  });
  const o = mesh(g, new T.CircleGeometry(1.88, 72), m, x, 0.011, z);
  o.rotation.x = -pi / 2;
  o.castShadow = false;
  return o;
}

export function grain(material) {
  const random = dice(),
    data = new Uint8Array(256 * 256);
  for (let i = 0; i < data.length; i++) data[i] = random() * 255;
  const tex = new T.DataTexture(data, 256, 256, T.RedFormat);
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.generateMipmaps = true;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.needsUpdate = true;
  material.onBeforeCompile = (s) => {
    s.uniforms.sand = { value: tex };
    s.uniforms.weather = breezeTime;
    s.vertexShader =
      "varying vec3 local; varying vec3 worldAt; varying vec3 facet;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n local=position; facet=normal; worldAt=(modelMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 local; varying vec3 worldAt; varying vec3 facet; uniform sampler2D sand; uniform float weather;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec2 q=local.xz+local.y*vec2(.64,1.);
 float freckles=texture2D(sand,q*.431).r*.13+texture2D(sand,q*.086).r*.095+texture2D(sand,q*.014).r*.082;
 // Project into the dominant face of the batched part. Warm timber
 // gets long grain, limewash gets larger mottled patches and wear.
 vec3 n=abs(facet);
 vec2 face=n.y>.7 ? local.xz : vec2(n.x>n.z ? local.z : local.x,local.y);
 vec3 dye=diffuseColor.rgb;
 float wood=smoothstep(.014,.071,dye.r-dye.g)*(1.-smoothstep(.405,.59,dye.r))*
            (1.-smoothstep(.074,.164,dye.b));
 float warp=texture2D(sand,face*vec2(.019,.006)).r;
 float grain=texture2D(sand,face*vec2(.196,.011)+vec2(warp*.008,0.)).r;
 float knots=smoothstep(.62,.88,grain)*.21;
 float plaster=texture2D(sand,face*.009+vec2(.001*warp)).r;
 float flecks=texture2D(sand,face*.059).r;
 float worn=smoothstep(.63,.89,plaster*.58+warp*.25+flecks*.17);
 vec3 clay=mix(vec3(1.041),vec3(.859,.794,.697),worn);
 diffuseColor.rgb*=mix(clay,vec3(1.07-.14*grain-knots+.12*(warp-.41)),wood);
 float dust=(1.-smoothstep(-.2,.55+plaster*.32,worldAt.y))*(1.-n.y);
 diffuseColor.rgb*=1.-vec3(.18,.22,.24)*dust;
 vec2 p=worldAt.xz-vec2(.62,.26)*weather;
 float cover=.5+.24*sin(p.x*.21+.61*sin(p.y*.18))+.18*sin(p.y*.289+p.x*.13)+.15*sin(p.x*.376+p.y*.23);
 diffuseColor.rgb*=(.862+freckles)*(1.-vec3(.139,.109,.067)*smoothstep(.51,.93,cover));`,
      );
  };
}
