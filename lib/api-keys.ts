import { createHash, randomBytes } from "node:crypto";

const KEY_PREFIX = "jm_live_";
const KEY_FORMAT = /^jm_live_[A-Za-z0-9_-]{43}$/;

/** A chave tem 256 bits aleatórios, então SHA-256 simples é suficiente. */
export const hashApiKey = (key: string) =>
  createHash("sha256").update(key).digest("hex");

export function generateApiKey() {
  const key = KEY_PREFIX + randomBytes(32).toString("base64url");
  return { key, prefix: key.slice(0, 14), keyHash: hashApiKey(key) };
}

/** Lê `Authorization: Bearer jm_live_...`; null se ausente ou malformado. */
export function readBearerKey(header: string | null) {
  const key = header?.match(/^Bearer\s+(\S+)$/i)?.[1];
  return key && KEY_FORMAT.test(key) ? key : null;
}
