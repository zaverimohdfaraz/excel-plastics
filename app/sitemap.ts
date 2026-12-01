import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/data/company";
import { products } from "@/data/products";

const pages: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/products", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/applications", priority: 0.7, changeFrequency: "monthly" },
  { path: "/recycling-process", priority: 0.6, changeFrequency: "yearly" },
  { path: "/quality", priority: 0.7, changeFrequency: "yearly" },
  { path: "/gallery", priority: 0.5, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/request-sample", priority: 0.8, changeFrequency: "yearly" },
  { path: "/request-quote", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), priority: p.priority, changeFrequency: p.changeFrequency })),
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.slug}`),
      priority: 0.8,
      changeFrequency: "monthly" as const,
      images: [absoluteUrl(p.image)],
    })),
  ];
}
