import { build } from "esbuild";
import { copyFileSync } from "node:fs";
await build({
  entryPoints: {
    "obol/game": "obol/main.mjs",
    "test/harbor": "harbor/main.mjs",
  },
  bundle: true,
  minify: true,
  target: "es2020",
  outdir: "_site",
  legalComments: "eof",
});
for (const [family, weight] of [
  ["cinzel", 700],
  ["barlow-semi-condensed", 500],
]) {
  const root = "node_modules/@fontsource/" + family;
  copyFileSync(
    root + "/files/" + family + "-latin-" + weight + "-normal.woff2",
    "_site/obol/" + family + ".woff2",
  );
  copyFileSync(root + "/LICENSE", "_site/obol/" + family + "-license.txt");
}
copyFileSync("node_modules/three/LICENSE", "_site/obol/three-license.txt");
