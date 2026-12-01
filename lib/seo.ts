import type { Metadata } from "next";
import { absoluteUrl, company, siteUrl } from "@/data/company";
import { ogImage } from "@/data/images";
import type { Faq, Product } from "@/types";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  image?: { src: string; width: number; height: number; alt?: string };
  noIndex?: boolean;
}

/** Unique title, description, canonical and Open Graph for every page. */
export function pageMetadata({ title, description, path, image, noIndex }: PageMetaInput): Metadata {
  const img = image ?? { ...ogImage, alt: `${company.name} — ${company.tagline}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: company.name,
      locale: "en_IN",
      url: path,
      title: `${title} | ${company.name}`,
      description,
      images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt ?? title }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${company.name}`, description, images: [img.src] },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

const orgId = () => `${siteUrl()}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": orgId(),
    name: company.name,
    alternateName: company.alternateName,
    description: company.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl(ogImage.src),
    telephone: company.primaryTel,
    email: company.email,
    founder: { "@type": "Person", name: company.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    hasMap: company.maps.link,
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: [
      "Reprocessed PP granules",
      "Reprocessed HDPE granules",
      "Recycled plastic granules",
      "Melt Flow Index",
      "Injection moulding materials",
    ],
    contactPoint: company.contacts.map((c) => ({
      "@type": "ContactPoint",
      telephone: c.tel,
      contactType: "sales",
      name: c.name,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    name: company.name,
    url: absoluteUrl("/"),
    publisher: { "@id": orgId() },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Describes the material only — no offers, prices, ratings or availability are invented. */
export function productJsonLd(p: Product) {
  const props: { "@type": "PropertyValue"; name: string; value: string }[] = [
    { "@type": "PropertyValue", name: "Material", value: "Reprocessed (recycled)" },
    { "@type": "PropertyValue", name: "Colour", value: p.colourName },
  ];
  if (p.polymer !== "TBC") props.push({ "@type": "PropertyValue", name: "Polymer", value: p.polymer });
  if (p.mfi) props.push({ "@type": "PropertyValue", name: "Indicative MFI", value: `${p.mfi.value} ${p.mfi.unit} (${p.mfi.condition})` });
  if (p.density) props.push({ "@type": "PropertyValue", name: "Indicative density", value: `${p.density.value} ${p.density.unit}` });
  if (p.process) props.push({ "@type": "PropertyValue", name: "Processing", value: p.process });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.summary,
    image: absoluteUrl(p.image),
    url: absoluteUrl(`/products/${p.slug}`),
    category: "Plastic raw material > Reprocessed plastic granules",
    material: p.polymer === "TBC" ? "Reprocessed plastic" : `Reprocessed ${p.polymer}`,
    color: p.colourName,
    brand: { "@type": "Brand", name: company.name },
    manufacturer: { "@id": orgId() },
    additionalProperty: props,
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
