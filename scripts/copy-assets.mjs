import { cp, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const srcHtmlDir = path.join(projectRoot, "src", "html");
const srcCssDir = path.join(projectRoot, "src", "css");
const distDir = path.join(projectRoot, "dist");
const distHtmlDir = path.join(distDir, "html");
const distCssDir = path.join(distDir, "css");

export async function copyAssets() {
	await mkdir(distDir, { recursive: true });
	await cp(srcHtmlDir, distHtmlDir, { recursive: true });
	await cp(srcCssDir, distCssDir, { recursive: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
	await copyAssets();
	console.log("Copied HTML and CSS assets to dist/");
}
