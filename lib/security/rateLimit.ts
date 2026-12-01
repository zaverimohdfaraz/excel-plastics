import "server-only";
import { upstashConfig } from "@/lib/env";

export interface RateLimitResult {
  allowed: boolean;
  retryAfter: number;
  /** "persistent" when backed by Upstash Redis, "memory" for the best-effort fallback. */
  backend: "persistent" | "memory";
}

/** Positive integer from env, or the fallback when unset, blank ("" → 0) or invalid. */
function positiveIntEnv(name: string, fallback: number): number {
  const n = Number((process.env[name] ?? "").trim());
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

const WINDOW_SECONDS = positiveIntEnv("RATE_LIMIT_WINDOW_SECONDS", 600);
const MAX_REQUESTS = positiveIntEnv("RATE_LIMIT_MAX", 8);

// Best-effort fallback only: Vercel may run several instances, so this is NOT a
// reliable limit in production. Configure Upstash for real rate limiting.
const memory = new Map<string, { count: number; reset: number }>();

async function upstash(commands: (string | number)[][]): Promise<unknown[] | null> {
  const cfg = upstashConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: unknown; error?: string }[];
    return data.map((d) => d.result ?? null);
  } catch {
    return null;
  }
}

export async function rateLimit(key: string): Promise<RateLimitResult> {
  const redisKey = `ep:rl:${key}`;
  const result = await upstash([
    ["INCR", redisKey],
    ["EXPIRE", redisKey, WINDOW_SECONDS, "NX"],
    ["TTL", redisKey],
  ]);
  if (result) {
    const count = Number(result[0]);
    const ttl = Math.max(Number(result[2]), 1);
    return { allowed: count <= MAX_REQUESTS, retryAfter: ttl, backend: "persistent" };
  }

  const now = Date.now();
  const entry = memory.get(redisKey);
  if (!entry || entry.reset < now) {
    memory.set(redisKey, { count: 1, reset: now + WINDOW_SECONDS * 1000 });
    if (memory.size > 5000) {
      for (const [k, v] of memory) if (v.reset < now) memory.delete(k);
    }
    return { allowed: true, retryAfter: 0, backend: "memory" };
  }
  entry.count += 1;
  return { allowed: entry.count <= MAX_REQUESTS, retryAfter: Math.ceil((entry.reset - now) / 1000), backend: "memory" };
}

const recent = new Map<string, number>();

/** Returns true if the same submission was already received recently (duplicate click / resend). */
export async function isDuplicate(fingerprint: string, ttlSeconds = 600): Promise<boolean> {
  const key = `ep:dup:${fingerprint}`;
  const result = await upstash([["SET", key, "1", "EX", ttlSeconds, "NX"]]);
  if (result) return result[0] !== "OK";
  const now = Date.now();
  const until = recent.get(key);
  if (until && until > now) return true;
  recent.set(key, now + ttlSeconds * 1000);
  return false;
}

/** Forgets a fingerprint so a retry after a failed delivery is not mistaken for a duplicate. */
export async function clearDuplicate(fingerprint: string): Promise<void> {
  const key = `ep:dup:${fingerprint}`;
  recent.delete(key);
  await upstash([["DEL", key]]);
}
