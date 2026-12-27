import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { ClientRecord, ClientUpsertDTO } from "@entre-mares/shared";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "entre-mares-data")
  : path.resolve(__dirname, "../../data");
const DATA_FILE = path.join(DATA_DIR, "clients.json");

/**
 * Arreglo PRIVADO en memoria del servidor.
 * Se sincroniza con services/api/data/clients.json (ignorado en git)
 * para conservar los cambios entre reinicios sin exponer datos al cliente.
 */
const PRIVATE_CLIENTS_STORE: ClientRecord[] = loadInitialRecords();

function loadInitialRecords(): ClientRecord[] {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((item): item is Partial<ClientRecord> => Boolean(item && typeof item === "object"))
      .map((item) => ({
        id: typeof item.id === "string" && item.id ? item.id : crypto.randomUUID(),
        cumpleanos: typeof item.cumpleanos === "string" ? item.cumpleanos : "",
        nombres: typeof item.nombres === "string" ? item.nombres : "",
        telefono: typeof item.telefono === "string" ? item.telefono : "",
        sellos:
          typeof item.sellos === "number" && Number.isFinite(item.sellos) && item.sellos >= 0
            ? Math.floor(item.sellos)
            : 0
      }));
  } catch {
    return [];
  }
}

function persistRecords(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(PRIVATE_CLIENTS_STORE, null, 2), "utf8");
}

export function readPrivateClientsSnapshot(): ClientRecord[] {
  return PRIVATE_CLIENTS_STORE.map((record) => ({ ...record }));
}

export function getPrivateClientsCount(): number {
  return PRIVATE_CLIENTS_STORE.length;
}

export function insertClientRecord(payload: ClientUpsertDTO): ClientRecord {
  const newRecord: ClientRecord = {
    id: crypto.randomUUID(),
    cumpleanos: payload.cumpleanos,
    nombres: payload.nombres,
    telefono: payload.telefono,
    sellos: payload.sellos
  };

  PRIVATE_CLIENTS_STORE.push(newRecord);
  persistRecords();
  return { ...newRecord };
}

export function updateClientRecord(id: string, payload: ClientUpsertDTO): ClientRecord | null {
  const index = PRIVATE_CLIENTS_STORE.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return null;
  }

  const existing = PRIVATE_CLIENTS_STORE[index];
  if (!existing) {
    return null;
  }

  const updated: ClientRecord = {
    id: existing.id,
    cumpleanos: payload.cumpleanos,
    nombres: payload.nombres,
    telefono: payload.telefono,
    sellos: payload.sellos
  };

  PRIVATE_CLIENTS_STORE[index] = updated;
  persistRecords();
  return { ...updated };
}

export function removeClientRecord(id: string): boolean {
  const index = PRIVATE_CLIENTS_STORE.findIndex((entry) => entry.id === id);
  if (index === -1) {
    return false;
  }

  PRIVATE_CLIENTS_STORE.splice(index, 1);
  persistRecords();
  return true;
}
