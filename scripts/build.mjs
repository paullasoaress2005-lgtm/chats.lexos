import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist");
const publicFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets",
  "docs",
];

await fs.rm(output, { force: true, recursive: true });
await fs.mkdir(output, { recursive: true });

for (const item of publicFiles) {
  await fs.cp(path.join(root, item), path.join(output, item), {
    force: true,
    recursive: true,
  });
}

console.log("Static CRM build generated in dist/");
