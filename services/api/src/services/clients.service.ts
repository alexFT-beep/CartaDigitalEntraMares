import type {
  ClientRecord,
  ClientUpsertDTO,
  SortField,
  SortMode
} from "@entre-mares/shared";
import {
  getPrivateClientsCount,
  insertClientRecord,
  readPrivateClientsSnapshot,
  removeClientRecord,
  updateClientRecord
} from "../store/clients.store.js";

const VALID_SORT_FIELDS: readonly SortField[] = [
  "cumpleanos",
  "nombres",
  "telefono",
  "sellos"
];
const VALID_SORT_MODES: readonly SortMode[] = ["abc", "asc", "desc"];

const esCollator = new Intl.Collator("es-PE", {
  sensitivity: "base",
  numeric: true
});

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export function normalizeSortField(input: unknown): SortField {
  if (typeof input === "string" && VALID_SORT_FIELDS.includes(input as SortField)) {
    return input as SortField;
  }
  return "nombres";
}

export function normalizeSortMode(input: unknown): SortMode {
  if (typeof input === "string" && VALID_SORT_MODES.includes(input as SortMode)) {
    return input as SortMode;
  }
  return "abc";
}

function compareFieldValues(
  a: ClientRecord,
  b: ClientRecord,
  field: SortField,
  mode: SortMode
): number {
  if (field === "sellos") {
    const diff = a.sellos - b.sellos;
    return mode === "desc" ? -diff : diff;
  }

  const valueA = a[field] ?? "";
  const valueB = b[field] ?? "";

  if (mode === "abc") {
    return esCollator.compare(valueA, valueB);
  }

  if (field === "cumpleanos") {
    const timeA = Date.parse(valueA);
    const timeB = Date.parse(valueB);
    if (Number.isFinite(timeA) && Number.isFinite(timeB)) {
      return mode === "asc" ? timeA - timeB : timeB - timeA;
    }
  }

  const base = esCollator.compare(valueA, valueB);
  return mode === "asc" ? base : -base;
}

export function validateClientPayload(raw: unknown): ClientUpsertDTO {
  if (!raw || typeof raw !== "object") {
    throw new ValidationError("Los datos del cliente no son válidos.");
  }

  const input = raw as Partial<Record<keyof ClientUpsertDTO, unknown>>;
  const nombres = typeof input.nombres === "string" ? input.nombres.trim() : "";
  const cumpleanos = typeof input.cumpleanos === "string" ? input.cumpleanos.trim() : "";
  const telefono = typeof input.telefono === "string" ? input.telefono.trim() : "";
  const sellosRaw = Number(input.sellos ?? 0);

  if (!nombres) {
    throw new ValidationError("Ingresa el nombre del cliente.");
  }

  if (nombres.length > 120) {
    throw new ValidationError("El nombre no puede superar 120 caracteres.");
  }

  if (cumpleanos.length > 40) {
    throw new ValidationError("El formato de cumpleaños no es válido.");
  }

  if (telefono.length > 30) {
    throw new ValidationError("El número de teléfono no puede superar 30 caracteres.");
  }

  if (!Number.isFinite(sellosRaw) || sellosRaw < 0 || sellosRaw > 999) {
    throw new ValidationError("La cantidad de sellos debe estar entre 0 y 999.");
  }

  return {
    cumpleanos,
    nombres,
    telefono,
    sellos: Math.floor(sellosRaw)
  };
}

export function listSortedClients(
  sortField: SortField,
  sortMode: SortMode
): ClientRecord[] {
  const snapshot = readPrivateClientsSnapshot();
  return snapshot.sort((a, b) => compareFieldValues(a, b, sortField, sortMode));
}

export function createClient(raw: unknown): { record: ClientRecord; total: number } {
  const dto = validateClientPayload(raw);
  const record = insertClientRecord(dto);
  return { record, total: getPrivateClientsCount() };
}

export function editClient(
  id: string,
  raw: unknown
): { record: ClientRecord; total: number } | null {
  const dto = validateClientPayload(raw);
  const updated = updateClientRecord(id, dto);
  if (!updated) {
    return null;
  }
  return { record: updated, total: getPrivateClientsCount() };
}

export function deleteClient(id: string): { deleted: boolean; total: number } {
  const deleted = removeClientRecord(id);
  return { deleted, total: getPrivateClientsCount() };
}
