"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { LIMITS, PHONE_PATTERN, POLYMER_OPTIONS } from "@/lib/validation/limits";
import { whatsappLink } from "@/lib/whatsapp";
import type { EnquiryKind } from "@/types";
import { TurnstileWidget } from "./TurnstileWidget";

export interface ProductOption {
  slug: string;
  name: string;
  polymer: string;
}

interface Props {
  kind: EnquiryKind;
  products: ProductOption[];
  /** Read ?product= from the URL to prefill (sample / quote pages). */
  prefillFromUrl?: boolean;
  compact?: boolean;
}

type Status = { state: "idle" } | { state: "sending" } | { state: "success" } | { state: "error"; message: string };

const endpoint: Record<EnquiryKind, string> = {
  enquiry: "/api/enquiry",
  sample: "/api/sample",
  quote: "/api/quote",
};

const inputCls =
  "mt-1.5 block w-full rounded-sm border border-line bg-white px-3.5 py-2.5 text-[0.97rem] text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/10 aria-[invalid=true]:border-red-600";

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  wide,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="text-[0.88rem] font-semibold text-navy">
        {label}
        {required ? <span className="text-red-700"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? <p className="mt-1 text-[0.8rem] text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[0.82rem] font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function EnquiryForm(props: Props) {
  if (props.prefillFromUrl) return <WithUrlPrefill {...props} />;
  return <FormBody {...props} initialProduct="" />;
}

function WithUrlPrefill(props: Props) {
  const params = useSearchParams();
  const slug = params.get("product") ?? "";
  const valid = props.products.some((p) => p.slug === slug) ? slug : "";
  return <FormBody key={valid} {...props} initialProduct={valid} />;
}

function FormBody({ kind, products, compact, initialProduct }: Props & { initialProduct: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [product, setProduct] = useState(initialProduct);
  const [polymer, setPolymer] = useState(() => {
    const p = products.find((x) => x.slug === initialProduct);
    return p && (p.polymer === "PP" || p.polymer === "HDPE") ? p.polymer : "";
  });
  const [token, setToken] = useState("");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const needsProduct = kind !== "enquiry";
  const id = (name: string) => `${kind}-${name}`;
  const err = (name: string) => errors[name];
  const a11y = (name: string) => ({
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? `${id(name)}-error` : undefined,
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "");
    const payload = {
      kind,
      name: get("name"),
      company: get("company"),
      phone: get("phone"),
      email: get("email"),
      product: get("product"),
      polymer: get("polymer"),
      colour: get("colour"),
      mfi: get("mfi"),
      application: get("application"),
      quantity: get("quantity"),
      location: get("location"),
      delivery: get("delivery"),
      message: get("message"),
      consent: fd.get("consent") === "on",
      website: get("website"),
      startedAt: startedAt.current || Date.now(),
      turnstileToken: token,
    };
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch(endpoint[kind], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && data.ok) {
        setStatus({ state: "success" });
        formRef.current?.reset();
      } else {
        setErrors(data.fieldErrors ?? {});
        setStatus({ state: "error", message: data.error ?? "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection, or contact us on WhatsApp." });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  if (status.state === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded border border-[#b9d5bb] bg-[#eef6ee] p-8 text-center outline-none">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#2d7a3a]" aria-hidden="true" />
        <h3 className="mt-3 text-2xl">Thank you — we have received your {kind === "sample" ? "sample request" : kind === "quote" ? "quote request" : "enquiry"}.</h3>
        <p className="mx-auto mt-2 max-w-md text-[0.97rem] text-muted">
          Our team will review your requirements and contact you. This does not confirm an order, price or sample dispatch.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setStatus({ state: "idle" })}
            className="inline-flex h-11 items-center rounded-sm border border-navy/25 px-5 font-semibold text-navy hover:border-navy"
          >
            Send another
          </button>
          <Link href="/products" className="inline-flex h-11 items-center rounded-sm bg-navy px-5 font-semibold text-ivory hover:bg-navy-deep">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  const selectedName = products.find((p) => p.slug === product)?.name;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="space-y-6" aria-describedby={status.state === "error" ? `${kind}-status` : undefined}>
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field id={id("name")} label="Full name" required error={err("name")}>
          <input id={id("name")} name="name" required minLength={2} maxLength={LIMITS.name} autoComplete="name" className={inputCls} {...a11y("name")} />
        </Field>
        <Field id={id("company")} label="Company name" error={err("company")}>
          <input id={id("company")} name="company" maxLength={LIMITS.company} autoComplete="organization" className={inputCls} {...a11y("company")} />
        </Field>
        <Field id={id("phone")} label="Phone / WhatsApp" required error={err("phone")}>
          <input id={id("phone")} name="phone" type="tel" required pattern={PHONE_PATTERN} maxLength={LIMITS.phone} autoComplete="tel" inputMode="tel" placeholder="+91" className={inputCls} {...a11y("phone")} />
        </Field>
        <Field id={id("email")} label="Email address" hint="We'll send an acknowledgement if provided." error={err("email")}>
          <input id={id("email")} name="email" type="email" maxLength={LIMITS.email} autoComplete="email" className={inputCls} {...a11y("email")} />
        </Field>

        {!compact ? (
          <>
            <Field id={id("product")} label="Product of interest" required={needsProduct} error={err("product")}>
              <select
                id={id("product")}
                name="product"
                required={needsProduct}
                value={product}
                onChange={(e) => {
                  setProduct(e.target.value);
                  const p = products.find((x) => x.slug === e.target.value);
                  if (p && (p.polymer === "PP" || p.polymer === "HDPE")) setPolymer(p.polymer);
                }}
                className={inputCls}
                {...a11y("product")}
              >
                <option value="">Select a product</option>
                {products.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
                <option value="not-sure">Not sure — please advise</option>
              </select>
            </Field>
            <Field id={id("polymer")} label="Polymer" error={err("polymer")}>
              <select id={id("polymer")} name="polymer" value={polymer} onChange={(e) => setPolymer(e.target.value)} className={inputCls} {...a11y("polymer")}>
                <option value="">Select</option>
                {POLYMER_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </Field>
            {kind !== "enquiry" ? (
              <>
                <Field id={id("colour")} label={kind === "sample" ? "Preferred colour" : "Colour"} error={err("colour")}>
                  <input id={id("colour")} name="colour" maxLength={LIMITS.colour} className={inputCls} {...a11y("colour")} />
                </Field>
                <Field id={id("mfi")} label="Required MFI" hint="e.g. 12–16 g/10 min @ 230°C/2.16 kg" error={err("mfi")}>
                  <input id={id("mfi")} name="mfi" maxLength={LIMITS.mfi} className={inputCls} {...a11y("mfi")} />
                </Field>
                <Field id={id("application")} label={kind === "sample" ? "Intended application" : "Application"} required={kind === "sample"} error={err("application")}>
                  <input id={id("application")} name="application" required={kind === "sample"} maxLength={LIMITS.application} placeholder="e.g. crates, buckets, pipes" className={inputCls} {...a11y("application")} />
                </Field>
                <Field
                  id={id("quantity")}
                  label={kind === "sample" ? "Approximate quantity (regular requirement)" : "Required quantity"}
                  required={kind === "quote"}
                  error={err("quantity")}
                >
                  <input id={id("quantity")} name="quantity" required={kind === "quote"} maxLength={LIMITS.quantity} placeholder="e.g. 5 tonnes / month" className={inputCls} {...a11y("quantity")} />
                </Field>
                <Field id={id("location")} label={kind === "sample" ? "Delivery location" : "Location"} required error={err("location")}>
                  <input id={id("location")} name="location" required minLength={2} maxLength={LIMITS.location} autoComplete="address-level2" className={inputCls} {...a11y("location")} />
                </Field>
                {kind === "quote" ? (
                  <Field id={id("delivery")} label="Delivery requirements" error={err("delivery")}>
                    <input id={id("delivery")} name="delivery" maxLength={LIMITS.delivery} placeholder="e.g. monthly, delivered to Bhiwandi" className={inputCls} {...a11y("delivery")} />
                  </Field>
                ) : null}
              </>
            ) : null}
          </>
        ) : null}

        <Field
          id={id("message")}
          label={kind === "enquiry" ? "Your requirement" : kind === "sample" ? "Additional requirements" : "Additional information"}
          required={kind === "enquiry"}
          error={err("message")}
          wide
        >
          <textarea
            id={id("message")}
            name="message"
            rows={compact ? 4 : 5}
            required={kind === "enquiry"}
            minLength={kind === "enquiry" ? 10 : undefined}
            maxLength={LIMITS.message}
            className={inputCls}
            {...a11y("message")}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Leave this field empty</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[0.9rem] text-ink">
          <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-navy" {...a11y("consent")} />
          <span>
            I agree that Excel Plastics may contact me about this enquiry by phone, WhatsApp or email, as described in the{" "}
            <Link href="/privacy-policy" className="font-semibold text-navy underline underline-offset-2">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {err("consent") ? (
          <p id={`${id("consent")}-error`} className="mt-1 text-[0.82rem] font-semibold text-red-700">
            {err("consent")}
          </p>
        ) : null}
      </div>

      <TurnstileWidget onToken={setToken} />

      <div ref={statusRef} tabIndex={-1} id={`${kind}-status`} aria-live="assertive" className="outline-none">
        {status.state === "error" ? (
          <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-[0.92rem] text-red-800">{status.message}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-navy px-7 font-semibold text-ivory transition hover:bg-navy-deep disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
          {status.state === "sending" ? "Sending…" : kind === "sample" ? "Request free sample" : kind === "quote" ? "Request quotation" : "Send enquiry"}
        </button>
        <a
          href={whatsappLink(kind === "sample" ? "sample" : kind === "quote" ? "quote" : "general", selectedName)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2 rounded-sm px-3 font-semibold text-[#187a42] hover:underline"
        >
          <WhatsAppIcon className="h-5 w-5" /> Or send on WhatsApp
        </a>
      </div>
    </form>
  );
}
