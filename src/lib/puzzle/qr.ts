import { createHash, randomBytes, randomInt } from "node:crypto";

/** 32 random bytes, URL-safe. Printed into the QR; never stored in plaintext. */
export function generateQrToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashQrToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function qrUrl(baseUrl: string, token: string): string {
  return `${baseUrl.replace(/\/$/, "")}/scan/${token}`;
}

/** Cryptographically secure integer in [0, maxExclusive). */
export function secureRandomInt(maxExclusive: number): number {
  return randomInt(maxExclusive);
}
