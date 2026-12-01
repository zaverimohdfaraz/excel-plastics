import type { GalleryImage } from "@/types";
import { products } from "./products";

/**
 * Gallery images. Add factory, godown, packing and dispatch photographs here
 * (files in /public/images/gallery/) and they appear under their category.
 */
const productShots: GalleryImage[] = products.map((p) => ({
  src: p.image,
  alt: p.imageAlt,
  caption: p.name,
  category: "Product Granules",
  width: 1024,
  height: 1024,
}));

const closeups: GalleryImage[] = [
  ["closeup-blue", "Blue granules, close-up"],
  ["closeup-milky", "Milky white PP, close-up"],
  ["closeup-black", "Black PP, close-up"],
  ["closeup-green", "Green PP, close-up"],
  ["closeup-red", "Red PP, close-up"],
  ["closeup-natural", "Natural white PP, close-up"],
  ["closeup-grey", "Reprocessed HDPE, close-up"],
].map(([file, caption]) => ({
  src: `/images/sections/${file}.webp`,
  alt: `${caption} showing individual cut granules`,
  caption,
  category: "Product Granules" as const,
  width: 1600,
  height: 900,
}));

export const galleryImages: GalleryImage[] = [...closeups.slice(0, 2), ...productShots, ...closeups.slice(2)];
