import crypto from "node:crypto";
import type { AuthUserPublic } from "@entre-mares/shared";
import { ENV } from "../config/env.js";
import { findPublicUserById } from "../store/users.store.js";

interface SessionPayload {
  sub: string;
  iat: number;
  exp: number;
}

function signPayload(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", ENV.sessionSecret)
    .update(encodedPayload)
    .digest("base64url");
}

export function createSessionToken(user: AuthUserPublic): string {
  const now = Date.now();
  const payload: SessionPayload = {
    sub: user.id,
    iat: now,
    exp: now + ENV.sessionTtlMs
  };

  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(encoded);
  return `${encoded}.${signature}`;
}

export function verifySessionToken(token: string | undefined): AuthUserPublic | null {
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSignature = signPayload(encodedPayload);
  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expectedSignature, "utf8");

  if (sigBuf.length !== expectedBuf.length) {
    return null;
  }

  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const raw = Buffer.from(encodedPayload, "base64url").toString("utf8");
    const payload = JSON.parse(raw) as Partial<SessionPayload>;

    if (
      typeof payload.sub !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Date.now()
    ) {
      return null;
    }

    return findPublicUserById(payload.sub);
  } catch {
    return null;
  }
}
