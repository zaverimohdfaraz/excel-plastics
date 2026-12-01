import "server-only";
import { createHash } from "node:crypto";

export const MAX_BODY_BYTES = 16 * 1024;

/** Same-origin check for state-changing requests (CSRF defence). */
export function isSameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    const o = new URL(origin);
    if (o.host === host) return true;
    const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    return configured ? new URL(configured).host === o.host : false;
  } catch {
    return false;
  }
}

export function isJson(req: Request): boolean {
  const ct = req.headers.get("content-type") ?? "";
  return ct.split(";")[0].trim().toLowerCase() === "application/json";
}

/** Reads the body as text with a hard size cap, without trusting Content-Length alone. */
export async function readLimitedBody(req: Request, limit = MAX_BODY_BYTES): Promise<string | null> {
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (declared > limit) return null;
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

/** Hash so raw IPs and phone numbers are never used as storage keys or logged. */
export function hashKey(...parts: string[]): string {
  return createHash("sha256").update(parts.join("|")).digest("hex").slice(0, 32);
}
