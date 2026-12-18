import * as T from "three";

export const breezeTime = { value: 0 };

// Each weight is measured in the final batch's local coordinates. Offset
// along +Z for hanging cloth, along X for a pennant trailing behind a mast.
export function hang(group, top, strength = 1) {
  const weight =
    typeof top === "function" ? top : (v) => Math.max(0, top - v.y) * strength;
  group.traverse((o) => {
    if (o.isMesh) o.userData.wind = weight;
  });
  return group;
}

function flutter(s) {
  s.uniforms.harborTime = breezeTime;
  s.vertexShader =
    `attribute float freeEdge;
uniform float harborTime;
` +
    s.vertexShader.replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
if(abs(freeEdge)>0.00001){
  vec3 p = (modelMatrix*vec4(position,1.)).xyz;
  float phase = dot(p.xz,vec2(1.7,.83));
  float f = abs(freeEdge);
  float gust = .62+.38*sin(harborTime*1.42-.56*phase);
  float wave = sin(3.5*harborTime-1.65*phase-3.8*f)
             +.34*sin(6.1*harborTime-3.8*phase-5.4*f);
  float bend = f*gust*(.065+.055*wave);
  if(freeEdge>0.) transformed.z += bend;
  else transformed.x += bend;
  transformed.y += .55*abs(bend)*gust;
}`,
    );
}

const depth = new T.MeshDepthMaterial({
  depthPacking: T.RGBADepthPacking,
  side: T.DoubleSide,
});
depth.onBeforeCompile = flutter;
let fabric;
export function flutterBatch(mesh, weights) {
  if (!fabric) {
    const skin = mesh.material;
    fabric = skin.clone();
    fabric.onBeforeCompile = (s, renderer) => {
      skin.onBeforeCompile(s, renderer);
      flutter(s);
    };
  }
  mesh.geometry.setAttribute("freeEdge", new T.BufferAttribute(weights, 1));
  mesh.material = fabric;
  mesh.customDepthMaterial = depth;
}
