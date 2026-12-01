/**
 * Single source of truth for company identity and contact details.
 * Every page, form, email template and JSON-LD block reads from here.
 */

const addressLines = [
  "H-1, H-2, Fosberry Road",
  "Kolsa Bunder, Gadi Adda",
  "Next to Buddu Dhaba",
  "Sewree East, Mumbai",
  "Maharashtra, India",
] as const;

const mapsQuery =
  "Excel Plastics, H-1, H-2, Fosberry Road, Kolsa Bunder, Gadi Adda, Sewree East, Mumbai, Maharashtra, India";

export const company = {
  name: "Excel Plastics",
  alternateName: "Excel Plastic",
  tagline: "Reprocessed PP & HDPE Granules",
  experienceYears: 25,
  experienceLabel: "25+ years",
  description:
    "Excel Plastics is a family-led plastic materials business in Sewree, Mumbai, with over 25 years of experience in reprocessed (recycled) PP and HDPE plastic granules for injection moulding, blow moulding and extrusion manufacturers.",
  shortDescription:
    "Family-led supplier of reprocessed PP and HDPE plastic granules from Sewree, Mumbai — over 25 years in the plastics trade.",
  owner: "Junaid Zaveri",
  family: ["Junaid Zaveri", "Faisal Zaveri", "Faraz Zaveri"],
  contacts: [
    { name: "Junaid Zaveri", phone: "+91 93225 55100", tel: "+919322555100", primary: true },
    { name: "Faisal Zaveri", phone: "+91 98214 82106", tel: "+919821482106", primary: false },
    { name: "Faraz Zaveri", phone: "+91 89281 73115", tel: "+918928173115", primary: false },
  ],
  primaryPhone: "+91 93225 55100",
  primaryTel: "+919322555100",
  whatsappNumber: "919322555100",
  email: "junaidzaveri3@gmail.com",
  address: {
    lines: addressLines,
    oneLine: addressLines.join(", "),
    street: "H-1, H-2, Fosberry Road, Kolsa Bunder, Gadi Adda, Next to Buddu Dhaba",
    locality: "Sewree East, Mumbai",
    region: "Maharashtra",
    country: "IN",
    countryName: "India",
  },
  maps: {
    /** Opens Google Maps searching the business address (no invented coordinates). */
    link: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
    embed: `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`,
  },
  policies: {
    freeSamples: "Available, subject to material availability and confirmation.",
    moq: "Discussed on enquiry",
    pricing: "Discussed on enquiry",
    packing: "Discussed on enquiry (25 kg bags are a common indicative option)",
    delivery: "Discussed on enquiry",
  },
  /** Add URLs when the accounts exist. Empty values are never rendered. */
  social: {
    instagram: "",
    linkedin: "",
    facebook: "",
    youtube: "",
  },
} as const;

export type SocialKey = keyof typeof company.social;

export function activeSocialLinks(): { key: SocialKey; url: string }[] {
  return (Object.entries(company.social) as [SocialKey, string][])
    .filter(([, url]) => url.trim().length > 0)
    .map(([key, url]) => ({ key, url }));
}

/** Production origin. Set NEXT_PUBLIC_SITE_URL when the Hostinger domain is connected. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export function absoluteUrl(path = "/"): string {
  return `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
