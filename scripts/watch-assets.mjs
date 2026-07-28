import { watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { copyAssets } from "./copy-assets.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const watchedDirs = [
  path.join(projectRoot, "src", "html"),
  path.join(projectRoot, "src", "css"),
];

let isCopyScheduled = false;

async function runCopy(message) {
  try {
    await copyAssets();
    if (message) {
      console.log(message);
    }
  } catch (error) {
    console.error("Asset copy failed:", error);
  }
}

function scheduleCopy() {
  if (isCopyScheduled) {
    return;
  }

  isCopyScheduled = true;
  setTimeout(async () => {
    isCopyScheduled = false;
    await runCopy("Assets updated in dist/");
  }, 100);
}

await runCopy("Initial asset copy complete.");

for (const dir of watchedDirs) {
  watch(dir, { recursive: true }, () => {
    scheduleCopy();
  });
  console.log(`Watching ${path.relative(projectRoot, dir)} for changes...`);
}

console.log("Asset watcher is running.");
