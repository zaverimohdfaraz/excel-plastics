import "server-only";

export interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
}

function read(name: string): string {
  return (process.env[name] ?? "").trim();
}

/** Returns SMTP config, or null when any required value is missing. Never exposed to clients. */
export function smtpConfig(): SmtpConfig | null {
  const host = read("SMTP_HOST");
  const port = Number(read("SMTP_PORT") || "465");
  const user = read("SMTP_USER");
  const pass = read("SMTP_PASS");
  const from = read("SMTP_FROM") || user;
  const to = read("ENQUIRY_TO");
  if (!host || !user || !pass || !from || !to || !Number.isFinite(port)) return null;
  const secureRaw = read("SMTP_SECURE").toLowerCase();
  const secure = secureRaw ? secureRaw === "true" : port === 465;
  return { host, port, secure, user, pass, from, to };
}

export function turnstileSecret(): string | null {
  return read("TURNSTILE_SECRET_KEY") || null;
}

export function upstashConfig(): { url: string; token: string } | null {
  const url = read("UPSTASH_REDIS_REST_URL");
  const token = read("UPSTASH_REDIS_REST_TOKEN");
  return url && token ? { url: url.replace(/\/+$/, ""), token } : null;
}

export function sendAcknowledgement(): boolean {
  return read("SEND_ACKNOWLEDGEMENT").toLowerCase() !== "false";
}

let warned = false;
/** Logs (once per instance) which production protections are not configured. Never logs values. */
export function warnMissingProductionConfig(): void {
  if (warned || process.env.NODE_ENV !== "production") return;
  warned = true;
  const missing: string[] = [];
  if (!smtpConfig()) missing.push("SMTP (enquiry email delivery)");
  if (!upstashConfig()) missing.push("Upstash Redis (persistent rate limiting)");
  if (!turnstileSecret()) missing.push("Cloudflare Turnstile (bot protection)");
  if (missing.length) console.warn(`[security] Not configured: ${missing.join("; ")}. See SECURITY.md.`);
}
