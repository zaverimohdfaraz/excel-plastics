import type { Application } from "@/types";

export const applications: Application[] = [
  {
    slug: "crates-containers",
    title: "Crates & Containers",
    summary: "Vegetable, fruit, dairy and industrial crates and storage containers.",
    detail:
      "Crates need a good balance of stiffness and impact strength. Reprocessed PP in natural, red, green and black is widely used, and some HDPE grades are also used for crates.",
    polymers: "PP; selected HDPE grades",
    image: "/images/products/pp-green.webp",
    imageAlt: "Green PP granules used for crates",
    productSlugs: ["pp-green", "pp-red", "pp-black", "hdpe-reprocessed-grey"],
  },
  {
    slug: "buckets-household",
    title: "Buckets, Tubs & Household Ware",
    summary: "Buckets, mugs, tubs, basins, closures and everyday household products.",
    detail:
      "For household products, a consistent look matters as much as performance. Milky white and natural PP give clean finishes, and black PP suits utility buckets.",
    polymers: "PP",
    image: "/images/products/pp-milky-white.webp",
    imageAlt: "Milky white PP granules used for buckets and household ware",
    productSlugs: ["pp-milky-white", "pp-natural-white", "pp-black"],
  },
  {
    slug: "furniture-chairs",
    title: "Plastic Furniture & Chairs",
    summary: "Moulded chairs, stools, tables and furniture components.",
    detail:
      "Furniture is usually injection moulded from PP. Our feedstock includes old plastic chairs, so this material is well suited to the application.",
    polymers: "PP",
    image: "/images/products/pp-red.webp",
    imageAlt: "Red PP granules used for plastic chairs",
    productSlugs: ["pp-reprocessed-natural", "pp-red", "pp-milky-white"],
  },
  {
    slug: "drums-jerry-cans",
    title: "Drums & Jerry Cans",
    summary: "Blow-moulded drums, jerry cans and industrial containers.",
    detail:
      "Blow moulding needs a low-MFI HDPE with good melt strength. Grade suitability must be confirmed for each product. Food and chemical-contact uses need specific verification.",
    polymers: "HDPE (low MFI, blow grades)",
    image: "/images/products/hdpe-blue.webp",
    imageAlt: "Blue plastic granules for drums and containers",
    productSlugs: ["hdpe-reprocessed-grey", "hdpe-blue"],
  },
  {
    slug: "pipes-conduits",
    title: "Pipes & Conduits",
    summary: "Non-pressure pipes, electrical conduits, ducts and extruded profiles.",
    detail:
      "Extrusion uses low-MFI HDPE. Reprocessed HDPE is common in non-pressure pipes and conduits. Pressure and potable-water pipes follow strict standards and are excluded unless specifically confirmed.",
    polymers: "HDPE",
    image: "/images/products/hdpe-reprocessed-grey.webp",
    imageAlt: "Grey reprocessed HDPE granules for pipes and conduits",
    productSlugs: ["hdpe-reprocessed-grey"],
  },
  {
    slug: "pallets-industrial",
    title: "Pallets & Industrial Components",
    summary: "Pallets, battery boxes, automotive parts and technical housings.",
    detail:
      "Industrial parts often use black reprocessed PP, which hides colour variation and performs well in utility products.",
    polymers: "PP; HDPE for some pallets",
    image: "/images/products/pp-black.webp",
    imageAlt: "Black PP granules for pallets and industrial components",
    productSlugs: ["pp-black", "hdpe-reprocessed-grey"],
  },
  {
    slug: "agriculture-nursery",
    title: "Nursery & Agricultural Products",
    summary: "Flower pots, nursery pots, trays and agricultural crates.",
    detail:
      "Green and black PP are common for pots and trays. For outdoor products, discuss UV exposure and expected life before production.",
    polymers: "PP",
    image: "/images/sections/closeup-green.webp",
    imageAlt: "Green granules close-up for nursery pots",
    productSlugs: ["pp-green", "pp-black"],
  },
  {
    slug: "general-injection",
    title: "General Injection-Moulded Products",
    summary: "Ghamela/tasla, caps, closures and general-purpose moulded items.",
    detail:
      "General-purpose reprocessed PP suits a wide range of moulded items where value and reliable processing matter most.",
    polymers: "PP",
    image: "/images/products/pp-reprocessed-natural.webp",
    imageAlt: "Natural reprocessed PP granules for general moulding",
    productSlugs: ["pp-reprocessed-natural", "pp-natural-white"],
  },
];

export const applicationDisclaimer =
  "Suitability depends on grade, formulation, processing conditions and end-use requirements. Reprocessed materials are not offered for food-contact, potable-water, pharmaceutical or other regulated uses unless specifically verified and confirmed in writing.";
