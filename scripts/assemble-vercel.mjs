import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "public");
const webDistDir = path.join(rootDir, "apps", "web", "dist");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// 1. Conserva los archivos estáticos de la Carta Digital en la raíz "/"
const staticEntries = ["index.html", "css", "js", "assets", "assets_bebidas"];
for (const entry of staticEntries) {
  const srcPath = path.join(rootDir, entry);
  if (fs.existsSync(srcPath)) {
    fs.cpSync(srcPath, path.join(outDir, entry), { recursive: true });
  }
}

// 2. Publica el Panel Administrativo compilado en "/panel"
if (!fs.existsSync(webDistDir)) {
  throw new Error(`No se encontró el build web en ${webDistDir}`);
}
fs.cpSync(webDistDir, path.join(outDir, "panel"), { recursive: true });

console.log("[build-vercel] Directorio public/ ensamblado (Carta en / y Panel en /panel).");
