import "server-only";
import { company } from "@/data/company";
import { getProduct } from "@/data/products";
import type { EnquiryInput } from "@/lib/validation/schemas";
import type { EnquiryKind } from "@/types";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const kindLabels: Record<EnquiryKind, string> = {
  enquiry: "General enquiry",
  sample: "Free sample request",
  quote: "Quotation request",
};

function productLabel(slug: string): string {
  if (!slug) return "";
  if (slug === "not-sure") return "Not sure — needs advice";
  return getProduct(slug)?.name ?? "";
}

function rows(input: EnquiryInput): [string, string][] {
  const r: [string, string][] = [
    ["Name", input.name],
    ["Company", input.company],
    ["Phone", input.phone],
    ["Email", input.email],
    ["Product", productLabel(input.product)],
    ["Polymer", input.polymer],
    ["Colour", input.colour],
    ["Required MFI", input.mfi],
    ["Application", input.application],
    ["Quantity", input.quantity],
    ["Location", input.location],
    ["Delivery requirements", input.delivery],
  ];
  return r.filter(([, v]) => v && v.length > 0);
}

function shell(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f6f0e3;font-family:Arial,Helvetica,sans-serif;color:#343a46">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f0e3;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e5ded1;border-radius:8px;overflow:hidden">
<tr><td style="background:#14254f;padding:20px 28px"><span style="font-family:Georgia,serif;font-size:22px;color:#fbf8f1">${escapeHtml(company.name)}</span><br><span style="font-size:11px;letter-spacing:2px;color:#c9a24a;text-transform:uppercase">${escapeHtml(company.tagline)}</span></td></tr>
<tr><td style="padding:28px"><h1 style="margin:0 0 16px;font-family:Georgia,serif;font-weight:normal;font-size:22px;color:#14254f">${escapeHtml(title)}</h1>${inner}</td></tr>
<tr><td style="background:#fbf8f1;border-top:1px solid #e5ded1;padding:16px 28px;font-size:12px;color:#5f6573">${escapeHtml(company.name)} · ${escapeHtml(company.address.oneLine)} · ${escapeHtml(company.primaryPhone)}</td></tr>
</table></td></tr></table></body></html>`;
}

export function companyNotification(input: EnquiryInput, receivedAt: Date) {
  const kind = input.kind as EnquiryKind;
  const when = receivedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const tableRows = rows(input)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#5f6573;width:38%;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#14254f;font-weight:bold">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const message = input.message
    ? `<h2 style="font-size:15px;color:#14254f;margin:22px 0 8px">Message</h2><p style="white-space:pre-wrap;margin:0;line-height:1.6">${escapeHtml(input.message)}</p>`
    : "";
  const html = shell(
    `New ${kindLabels[kind].toLowerCase()}`,
    `<p style="margin:0 0 16px;color:#5f6573">Received ${escapeHtml(when)} (IST) via the website.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">${tableRows}</table>${message}`,
  );
  const text = [
    `New ${kindLabels[kind]} — ${when} IST`,
    "",
    ...rows(input).map(([k, v]) => `${k}: ${v}`),
    ...(input.message ? ["", "Message:", input.message] : []),
  ].join("\n");
  const subjectProduct = productLabel(input.product);
  const subject = `${kindLabels[kind]}${subjectProduct ? ` — ${subjectProduct}` : ""} — ${input.name}`.replace(/[\r\n]+/g, " ").slice(0, 180);
  return { subject, html, text };
}

/** Customer acknowledgement. Contains no user-supplied free text, so it cannot be abused to relay content. */
export function customerAcknowledgement(kind: EnquiryKind) {
  const body = `Thank you for contacting ${company.name}. We have received your ${kindLabels[kind].toLowerCase()} and our team will review your requirements. We appreciate your interest in our reprocessed plastic granules.`;
  const note = "This is an automatic acknowledgement. It does not confirm an order, price or sample dispatch. Our team will contact you to discuss the details.";
  const html = shell(
    "We have received your enquiry",
    `<p style="margin:0 0 14px;line-height:1.6">${escapeHtml(body)}</p>
<p style="margin:0 0 14px;line-height:1.6">For anything urgent, call or WhatsApp ${escapeHtml(company.owner)} on <a href="tel:${company.primaryTel}" style="color:#14254f">${escapeHtml(company.primaryPhone)}</a>.</p>
<p style="margin:0;font-size:12px;color:#5f6573">${escapeHtml(note)}</p>`,
  );
  const text = `${body}\n\nFor anything urgent, call or WhatsApp ${company.owner} on ${company.primaryPhone}.\n\n${note}`;
  return { subject: `We received your enquiry — ${company.name}`, html, text };
}
