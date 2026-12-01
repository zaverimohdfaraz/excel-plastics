import "server-only";
import { turnstileSecret } from "@/lib/env";

/**
 * Verifies a Cloudflare Turnstile token server-side.
 * Returns "disabled" when no secret is configured (forms still work, with the other protections).
 */
export async function verifyTurnstile(token: string, ip: string | null): Promise<"ok" | "failed" | "disabled"> {
  const secret = turnstileSecret();
  if (!secret) return "disabled";
  if (!token) return "failed";
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true ? "ok" : "failed";
  } catch {
    return "failed";
  }
}
