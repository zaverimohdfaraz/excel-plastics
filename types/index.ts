export type Polymer = "PP" | "HDPE" | "TBC";

export type ProductCategory = "pp" | "hdpe" | "other";

export interface SpecRange {
  /** Human readable range, e.g. "10–16" */
  value: string;
  unit: string;
  /** Test condition, e.g. "230°C / 2.16 kg" */
  condition?: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  polymer: Polymer;
  /** Shown when the polymer is still to be confirmed by the company. */
  polymerNote?: string;
  colourName: string;
  /** Hex used for the colour swatch. */
  swatch: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string[];
  mfi?: SpecRange;
  density?: SpecRange;
  process?: string;
  feedstock?: string;
  applications: string[];
  suitability: string[];
  faqs: { q: string; a: string }[];
  featured: boolean;
  related: string[];
}

export interface Application {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  polymers: string;
  image: string;
  imageAlt: string;
  productSlugs: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: Faq[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export type GalleryCategory =
  | "Product Granules"
  | "Raw Materials"
  | "Manufacturing"
  | "Godown"
  | "Packing"
  | "Dispatch";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export type EnquiryKind = "enquiry" | "sample" | "quote";
