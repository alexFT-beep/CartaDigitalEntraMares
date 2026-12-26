import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envFilePath = path.resolve(__dirname, "../../.env");

/**
 * Carga variables de entorno desde services/api/.env si existe,
 * sin sobrescribir las variables ya definidas en el sistema.
 */
function loadLocalEnvFile(): void {
  if (!fs.existsSync(envFilePath)) {
    return;
  }

  const raw = fs.readFileSync(envFilePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();

    if (!process.env[key]) {
      process.env[key] = value.replace(/^["']|["']$/g, "");
    }
  }
}

loadLocalEnvFile();

const isProduction = process.env.NODE_ENV === "production";
const port = Number(process.env.PORT ?? 4000);
const clientOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

const sessionSecret =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString("hex");

export const ENV = {
  isProduction,
  port: Number.isFinite(port) && port > 0 ? port : 4000,
  clientOrigin,
  sessionSecret,
  cookieName: "em_panel_session",
  sessionTtlMs: 1000 * 60 * 60 * 8, // 8 horas
  adminUser: process.env.ADMIN_USER?.trim() ?? "",
  adminPassword: process.env.ADMIN_PASSWORD ?? "",
  adminDisplayName: process.env.ADMIN_DISPLAY_NAME?.trim() || "Administración Entre Mares"
} as const;
