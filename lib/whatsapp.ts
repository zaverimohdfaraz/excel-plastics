import { company } from "@/data/company";

export type WhatsAppIntent = "general" | "product" | "sample" | "quote" | "custom";

export function whatsappMessage(intent: WhatsAppIntent, productName?: string): string {
  const greeting = `Hello ${company.name},`;
  switch (intent) {
    case "product":
      return `${greeting} I am interested in your ${productName ?? "plastic granules"}. Please share the available specifications, pricing, MOQ and sample details.`;
    case "sample":
      return `${greeting} I would like to request a free sample${productName ? ` of ${productName}` : ""}. Please let me know the next steps.`;
    case "quote":
      return `${greeting} Please share a quotation${productName ? ` for ${productName}` : ""}. My required quantity and application are:`;
    case "custom":
      return `${greeting} I am looking for a specific grade / colour / MFI. My requirement is:`;
    default:
      return `${greeting} I would like to know more about your reprocessed PP and HDPE granules.`;
  }
}

export function whatsappLink(intent: WhatsAppIntent = "general", productName?: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(whatsappMessage(intent, productName))}`;
}

export function telLink(tel: string = company.primaryTel): string {
  return `tel:${tel}`;
}

export function mailLink(subject?: string): string {
  return subject ? `mailto:${company.email}?subject=${encodeURIComponent(subject)}` : `mailto:${company.email}`;
}
