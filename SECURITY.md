# Security — Excel Plastics website

This is a public brochure site with three enquiry forms. It has no login, admin panel or database, which keeps the attack surface small. Security is layered. **No website is immune to attacks**; these measures reduce risk.

## What is implemented

| Layer | Implementation | Status |
|---|---|---|
| HTTPS / HSTS | Vercel serves HTTPS; `Strict-Transport-Security: max-age=63072000; includeSubDomains` | Active on deploy |
| Security headers | CSP, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP (`next.config.ts`) | Active |
| CSP | `default-src 'self'`; scripts from self (+ Turnstile); frames only Google Maps + Turnstile; no `unsafe-eval` in production; `object-src 'none'`; `form-action 'self'` | Active |
| Same-origin / CSRF | API rejects requests whose `Origin` doesn't match the host (403); POST only; JSON content type only (415); no CORS headers | Active |
| Body limits | 16 KB hard cap, streamed (413) | Active |
| Validation | Zod `strictObject` on the server: unknown fields rejected, length limits, phone pattern, email format, product slug allow-list, control-character / CRLF rejection | Active |
| Email header injection | Single-line fields reject CR/LF; recipient is fixed in server config; subject sanitised | Active |
| HTML injection in email | All user values HTML-escaped in templates; acknowledgement email contains **no** user-supplied text | Active |
| XSS | React escaping; `dangerouslySetInnerHTML` used only for server-generated JSON-LD (with `<` escaped) and a one-line static script | Active |
| Spam | Honeypot field + minimum fill time (3 s): bots get a fake success and nothing is sent | Active |
| Duplicate submissions | Button disabled while sending + server fingerprint de-duplication (10 min) | Active |
| Rate limiting | Per-IP, per-form fixed window (default 8 / 10 min) | **Persistent only when Upstash is configured.** Without Upstash it falls back to per-instance memory, which is NOT reliable on Vercel |
| Bot protection | Cloudflare Turnstile, verified server-side | **Only when `TURNSTILE_SECRET_KEY` + `NEXT_PUBLIC_TURNSTILE_SITE_KEY` are set** |
| Secrets | Server-only modules (`import "server-only"`); no secret uses `NEXT_PUBLIC_`; `.env*` git-ignored | Active |
| Errors | Generic public errors; SMTP errors never returned; logs record error type only, never form contents | Active |
| Startup warning | Production logs `[security] Not configured: …` once if SMTP / Upstash / Turnstile are missing | Active |
| Health check | `GET /api/health` returns `{"status":"ok"}` and nothing else | Active |

### CSP trade-off (deliberate)

Next.js needs inline bootstrap scripts. A per-request **nonce** CSP would remove `'unsafe-inline'` but would force **every page to render dynamically**, losing static/CDN caching and speed. For a content site with no user-generated content and no third-party scripts, a static CSP with `'unsafe-inline'` scripts (no `unsafe-eval`) is the better balance. If analytics or other third-party scripts are added later, revisit this (nonce via `proxy.ts`, or Next's experimental SRI).

## Deployment checklist

- [ ] SMTP variables set in Vercel; a test enquiry, sample and quote **all arrive** at `ENQUIRY_TO`
- [ ] Acknowledgement email arrives at a test address (check spam folder; domain email + SPF/DKIM improves this)
- [ ] Upstash Redis created (free tier is enough); `UPSTASH_REDIS_REST_URL` / `TOKEN` set
- [ ] Cloudflare Turnstile site created for the production domain; both keys set; widget visible on forms
- [ ] Vercel logs show **no** `[security] Not configured` warning after the first form submission
- [ ] Vercel → Settings → Deployment Protection enabled for Preview deployments
- [ ] Vercel Firewall: enable Bot protection / Attack Challenge Mode where your plan allows; optionally add a rate-limit rule for `/api/*` (plan-dependent — not assumed)
- [ ] Custom domain added; HTTPS certificate active; `NEXT_PUBLIC_SITE_URL` set
- [ ] `npm audit` reviewed — no critical/high issues
- [ ] securityheaders.com and the Google Rich Results Test run against the live URL

## Tests performed during development

Run locally against the production build (`npm run build && npm start`):

| Test | Expected | Result |
|---|---|---|
| Cross-origin POST (`Origin: https://evil.example`) | 403 | ✅ 403 |
| POST without Origin | 403 | ✅ 403 |
| `Content-Type: text/plain` | 415 | ✅ 415 |
| GET on API route | 405 | ✅ 405 |
| Malformed JSON | 400 | ✅ 400 |
| Empty object | 422 + field errors | ✅ 422 |
| Unexpected extra field | 400 (no details) | ✅ 400 |
| Invalid phone + email | 422 | ✅ 422 |
| CRLF in name (header injection) | 422 | ✅ 422 |
| Product slug not in allow-list | 422 | ✅ 422 |
| Honeypot filled | 200 fake success, nothing sent | ✅ |
| Submitted < 3 s after load | 200 fake success, nothing sent | ✅ |
| 20 KB body | 413 | ✅ 413 |
| Repeated requests | 429 after limit | ✅ 429 on 7th (memory fallback) |
| Valid request, SMTP missing | 503 with phone/WhatsApp fallback | ✅ 503 |
| Unknown product URL | 404 status | ✅ 404 |
| Security headers present on pages | CSP, HSTS, XFO, etc. | ✅ |

**Not yet tested (needs live credentials):** real SMTP delivery, Turnstile token verification against Cloudflare, Upstash persistence across instances. Test these on the first Vercel deployment.

## Commands

```bash
npm audit                # dependency vulnerabilities
npm run lint && npx tsc --noEmit && npm run build
```
