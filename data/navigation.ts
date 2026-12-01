import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products", description: "The complete reprocessed range" },
      { label: "PP Granules", href: "/products?category=pp", description: "Natural, milky, red, green, black" },
      { label: "HDPE Granules", href: "/products?category=hdpe", description: "Reprocessed HDPE for extrusion" },
      { label: "Other Materials", href: "/products?category=other", description: "Blue and reprocess material" },
    ],
  },
  { label: "Applications", href: "/applications" },
  { label: "Our Process", href: "/recycling-process" },
  { label: "Quality", href: "/quality" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerCompanyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/recycling-process" },
  { label: "Quality & Specifications", href: "/quality" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerActionLinks = [
  { label: "Request Free Sample", href: "/request-sample" },
  { label: "Request a Quote", href: "/request-quote" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];
