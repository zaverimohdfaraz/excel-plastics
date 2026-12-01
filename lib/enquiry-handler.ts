import "server-only";
import { company } from "@/data/company";
import { warnMissingProductionConfig } from "@/lib/env";
import { sendEnquiryEmails } from "@/lib/email/send";
import { rateLimit, isDuplicate, clearDuplicate } from "@/lib/security/rateLimit";
import { clientIp, hashKey, isJson, isSameOrigin, readLimitedBody } from "@/lib/security/request";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { MIN_FILL_MS } from "@/lib/validation/limits";
import { schemas } from "@/lib/validation/schemas";
import type { EnquiryKind } from "@/types";

const FALLBACK = `Please call or WhatsApp us on ${company.primaryPhone}, or email ${company.email}.`;

function json(status: number, body: Record<string, unknown>, extra?: Record<string, string>) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...extra },
  });
}

/** Shared, hardened POST handler for the enquiry, sample and quote endpoints. */
export function createEnquiryHandler(kind: EnquiryKind) {
  return async function POST(req: Request): Promise<Response> {
    warnMissingProductionConfig();

    if (!isSameOrigin(req)) return json(403, { ok: false, error: "Forbidden." });
    if (!isJson(req)) return json(415, { ok: false, error: "Unsupported content type." });

    const ip = clientIp(req);
    const limit = await rateLimit(`${kind}:${hashKey(ip)}`);
    if (!limit.allowed) {
      return json(
        429,
        { ok: false, error: `Too many submissions. Please try again in a few minutes. ${FALLBACK}` },
        { "Retry-After": String(limit.retryAfter) },
      );
    }

    const raw = await readLimitedBody(req);
    if (raw === null) return json(413, { ok: false, error: "Request too large." });

    let payload: unknown;
    try {
      payload = JSON.parse(raw);
    } catch {
      return json(400, { ok: false, error: "Invalid request." });
    }
    if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
      return json(400, { ok: false, error: "Invalid request." });
    }

    const parsed = schemas[kind].safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      // Unknown keys mean a tampered or automated request — don't echo details.
      if (parsed.error.issues.some((i) => i.code === "unrecognized_keys")) {
        return json(400, { ok: false, error: "Invalid request." });
      }
      return json(422, { ok: false, error: "Please check the highlighted fields.", fieldErrors });
    }
    const data = parsed.data;

    // Honeypot or impossibly fast submission: pretend success, send nothing.
    const elapsed = Date.now() - data.startedAt;
    if (data.website || elapsed < MIN_FILL_MS || elapsed > 1000 * 60 * 60 * 24) {
      return json(200, { ok: true });
    }

    const captcha = await verifyTurnstile(data.turnstileToken, ip === "unknown" ? null : ip);
    if (captcha === "failed") {
      return json(400, { ok: false, error: "Verification failed. Please complete the security check and try again." });
    }

    const fingerprint = hashKey(kind, data.phone, data.product, data.message, data.quantity);
    if (await isDuplicate(fingerprint)) {
      return json(200, { ok: true, duplicate: true });
    }

    let result: Awaited<ReturnType<typeof sendEnquiryEmails>>;
    try {
      result = await sendEnquiryEmails(data);
    } catch (err) {
      console.error("[enquiry] unexpected send error:", err instanceof Error ? err.name : "unknown");
      result = "failed";
    }
    // Not delivered: let the customer retry instead of getting a fake "duplicate" success.
    if (result !== "sent") await clearDuplicate(fingerprint);
    if (result === "not-configured") {
      console.error("[enquiry] SMTP not configured — enquiry could not be delivered.");
      return json(503, { ok: false, error: `Our online form is temporarily unavailable. ${FALLBACK}` });
    }
    if (result === "failed") {
      return json(502, { ok: false, error: `We could not send your message right now. ${FALLBACK}` });
    }
    return json(200, { ok: true });
  };
}
