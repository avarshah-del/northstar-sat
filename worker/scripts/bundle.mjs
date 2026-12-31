import { build } from "esbuild";
import { mkdir } from "node:fs/promises";

await mkdir(new URL("../bundle", import.meta.url), { recursive: true });

await build({
  entryPoints: [new URL("../src/index.js", import.meta.url).pathname],
  outfile: new URL("../bundle/worker.js", import.meta.url).pathname,
  bundle: true,
  format: "esm",
  platform: "neutral",
  target: "es2022",
  legalComments: "none",
});

console.log("Wrote worker/bundle/worker.js");
