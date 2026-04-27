import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const assets = ["index.html", "styles.css", "script.js"];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const asset of assets) {
  const source = join(root, asset);
  const target = join(dist, asset);

  if (!existsSync(source)) {
    throw new Error(`Missing asset: ${asset}`);
  }

  copyFileSync(source, target);
}

console.log("Build complete: static files copied to dist/");
