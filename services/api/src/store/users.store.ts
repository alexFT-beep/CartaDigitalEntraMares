import crypto from "node:crypto";
import type { AuthUserPublic } from "@entre-mares/shared";
import { ENV } from "../config/env.js";

interface StoredUserRecord extends AuthUserPublic {
  salt: string;
  passwordHash: string;
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function createStoredUser(
  id: string,
  username: string,
  displayName: string,
  role: "admin" | "staff",
  plainPassword: string
): StoredUserRecord {
  const salt = crypto.randomBytes(16).toString("hex");
  return {
    id,
    username: username.toLowerCase(),
    displayName,
    role,
    salt,
    passwordHash: hashPassword(plainPassword, salt)
  };
}

/**
 * Arreglo PRIVADO de usuarios en memoria del servidor.
 * Nunca se incluye en el bundle del frontend ni se expone en ningún endpoint.
 */
const PRIVATE_USERS_STORE: StoredUserRecord[] = [];

const DEFAULT_TEST_USER = ENV.adminUser || "admin";
const DEFAULT_TEST_PASSWORD = ENV.adminPassword || "1234";

PRIVATE_USERS_STORE.push(
  createStoredUser(
    "usr-admin-01",
    DEFAULT_TEST_USER,
    ENV.adminDisplayName,
    "admin",
    DEFAULT_TEST_PASSWORD
  )
);

export function hasConfiguredUsers(): boolean {
  return PRIVATE_USERS_STORE.length > 0;
}

export function verifyUserCredentials(
  username: string,
  password: string
): AuthUserPublic | null {
  const normalized = username.trim().toLowerCase();
  if (!normalized || !password) {
    return null;
  }

  const user = PRIVATE_USERS_STORE.find((entry) => entry.username === normalized);
  if (!user) {
    // Ejecuta un cálculo equivalente para evitar diferencias evidentes de tiempo
    crypto.scryptSync(password, "entre-mares-timing-guard", 64);
    return null;
  }

  const candidateHash = Buffer.from(hashPassword(password, user.salt), "hex");
  const expectedHash = Buffer.from(user.passwordHash, "hex");

  if (candidateHash.length !== expectedHash.length) {
    return null;
  }

  const valid = crypto.timingSafeEqual(candidateHash, expectedHash);
  if (!valid) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role
  };
}

export function findPublicUserById(userId: string): AuthUserPublic | null {
  const user = PRIVATE_USERS_STORE.find((entry) => entry.id === userId);
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role
  };
}
