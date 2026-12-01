import type { Product, ProductCategory } from "@/types";

const PP_MFI_CONDITION = "230°C / 2.16 kg";
const HDPE_MFI_CONDITION = "190°C / 2.16 kg";

const commonSuitability = [
  "Confirm MFI, density and colour against your current material before bulk ordering.",
  "Request a free sample and run a trial batch on your own machine and mould.",
  "Not offered for food-contact, potable-water or pharmaceutical applications unless specifically confirmed in writing.",
];

export const products: Product[] = [
  {
    slug: "pp-natural-white",
    name: "Natural White PP Granules",
    shortName: "Natural White PP",
    category: "pp",
    polymer: "PP",
    colourName: "Natural / translucent white",
    swatch: "#ECEAE2",
    image: "/images/products/pp-natural-white.webp",
    imageAlt: "Heap of natural translucent white reprocessed polypropylene granules on a cream background",
    summary: "Translucent natural PP for light-coloured injection-moulded containers, caps and household ware.",
    description: [
      "Our Natural White PP granules are reprocessed polypropylene with a clean, slightly translucent appearance. The natural base makes them a practical choice where moulders want a light product or plan to add their own masterbatch colour.",
      "They are typically processed by injection moulding into containers, caps and everyday household items.",
    ],
    mfi: { value: "10–16", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.91", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "Sorted PP crates and caps",
    applications: ["Containers", "Caps and closures", "Household ware"],
    suitability: [
      "The natural base accepts masterbatch for light colours.",
      ...commonSuitability,
    ],
    faqs: [
      {
        q: "Can Natural White PP be coloured?",
        a: "Yes. A natural base is generally the most flexible starting point for masterbatch colouring. Results depend on the masterbatch, dosage and your process, so we recommend a trial with a sample.",
      },
      {
        q: "Is it suitable for food containers?",
        a: "We do not offer reprocessed material for food-contact use unless suitability has been specifically confirmed in writing for a defined application.",
      },
    ],
    featured: true,
    related: ["pp-milky-white", "pp-reprocessed-natural", "pp-black"],
  },
  {
    slug: "pp-milky-white",
    name: "Milky White PP Granules",
    shortName: "Milky White PP",
    category: "pp",
    polymer: "PP",
    colourName: "Milky white (opaque)",
    swatch: "#F2F0E8",
    image: "/images/products/pp-milky-white.webp",
    imageAlt: "Heap of opaque milky white reprocessed PP granules",
    summary: "Opaque milky white PP for buckets, tubs, closures and clean-looking household products.",
    description: [
      "Milky White PP granules give an opaque, uniform white finish. They are a popular choice for buckets, tubs and closures, where a clean, consistent appearance matters to the final customer.",
      "The material is reprocessed from sorted polypropylene sources such as caps and plastic chairs.",
    ],
    mfi: { value: "12–18", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.91", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "Sorted PP caps and plastic chairs",
    applications: ["Buckets", "Tubs", "Closures", "Household items"],
    suitability: ["An opaque white finish suits visible consumer products.", ...commonSuitability],
    faqs: [
      {
        q: "What is the difference between milky white and natural white PP?",
        a: "Milky white is opaque, with a solid white appearance. Natural white is more translucent. Choose based on the look of your finished product.",
      },
      {
        q: "Is the shade consistent between lots?",
        a: "Colour can vary between batches of reprocessed material. Share your reference product or shade and we will discuss what is currently available.",
      },
    ],
    featured: true,
    related: ["pp-natural-white", "pp-reprocessed-natural", "pp-red"],
  },
  {
    slug: "pp-red",
    name: "Red PP Granules",
    shortName: "Red PP",
    category: "pp",
    polymer: "PP",
    colourName: "Red",
    swatch: "#CE2026",
    image: "/images/products/pp-red.webp",
    imageAlt: "Heap of glossy red reprocessed PP granules",
    summary: "Bright red reprocessed PP for crates, bins, chairs and luggage components.",
    description: [
      "Red PP granules are reprocessed from coloured polypropylene crates and chairs. They are used by moulders who need a strong red colour for crates, bins, furniture and luggage parts.",
      "Using pre-coloured granules can reduce or remove the need for separate colour masterbatch in many products.",
    ],
    mfi: { value: "12–20", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.92", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "Coloured PP crates and chairs",
    applications: ["Crates", "Bins", "Chairs", "Luggage components"],
    suitability: ["Pre-coloured material for red finished products.", ...commonSuitability],
    faqs: [
      {
        q: "Can you match a specific shade of red?",
        a: "Custom colour requests can be discussed. Share a sample or photo of your target shade and we will confirm what is possible.",
      },
    ],
    featured: true,
    related: ["pp-green", "pp-black", "pp-milky-white"],
  },
  {
    slug: "pp-green",
    name: "Green PP Granules",
    shortName: "Green PP",
    category: "pp",
    polymer: "PP",
    colourName: "Green",
    swatch: "#2E963E",
    image: "/images/products/pp-green.webp",
    imageAlt: "Heap of green reprocessed PP granules",
    summary: "Green reprocessed PP for vegetable and fruit crates, flower pots and nursery pots.",
    description: [
      "Green PP granules are widely used for agricultural and horticultural products. Typical uses are vegetable and fruit crates, flower pots and nursery pots.",
      "The material is reprocessed from sorted PP crates and chairs.",
    ],
    mfi: { value: "12–20", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.92", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "PP crates and chairs",
    applications: ["Vegetable crates", "Fruit crates", "Flower pots", "Nursery pots"],
    suitability: ["A common colour for agricultural products.", ...commonSuitability],
    faqs: [
      {
        q: "Is green PP suitable for outdoor products like pots?",
        a: "Outdoor life depends on UV stabilisation, wall thickness and use. Discuss your product with us and run a trial before production.",
      },
    ],
    featured: true,
    related: ["pp-red", "pp-black", "pp-reprocessed-natural"],
  },
  {
    slug: "pp-black",
    name: "Black PP Granules",
    shortName: "Black PP",
    category: "pp",
    polymer: "PP",
    colourName: "Black",
    swatch: "#222326",
    image: "/images/products/pp-black.webp",
    imageAlt: "Heap of glossy black reprocessed PP granules",
    summary: "Black reprocessed PP for battery boxes, buckets, pallets and automotive components.",
    description: [
      "Black PP granules are reprocessed from mixed polypropylene. Black hides minor colour variation, which makes it one of the most practical grades for industrial and utility products.",
      "Common uses include battery boxes, buckets, pallets and automotive components.",
    ],
    mfi: { value: "8–16", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.93", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "Mixed PP material",
    applications: ["Battery boxes", "Buckets", "Pallets", "Automotive components"],
    suitability: ["Black hides minor colour variation in recycled feedstock.", ...commonSuitability],
    faqs: [
      {
        q: "Why choose black reprocessed PP?",
        a: "Black is forgiving with mixed recycled feedstock and suits utility, industrial and automotive parts where appearance is less critical than performance and cost.",
      },
    ],
    featured: true,
    related: ["pp-reprocessed-natural", "pp-red", "hdpe-reprocessed-grey"],
  },
  {
    slug: "hdpe-blue",
    name: "Blue Plastic Granules",
    shortName: "Blue Granules",
    category: "other",
    polymer: "TBC",
    polymerNote: "Polymer (HDPE or PP) to be confirmed with Excel Plastics for each lot.",
    colourName: "Blue",
    swatch: "#1E4EB2",
    image: "/images/products/hdpe-blue.webp",
    imageAlt: "Heap of royal blue reprocessed plastic granules",
    summary: "Blue reprocessed plastic granules. Polymer, MFI and density are confirmed on enquiry.",
    description: [
      "Blue plastic granules are part of our regular range. The polymer type, MFI and density are confirmed with each enquiry, so you receive accurate information for your process.",
      "Share your application and machine type, and our team will advise on the current material and arrange a free sample.",
    ],
    applications: ["Confirmed on enquiry, based on polymer and grade"],
    suitability: [
      "Polymer and grade must be confirmed before use. Please enquire with your application details.",
      ...commonSuitability,
    ],
    faqs: [
      {
        q: "Is the blue material HDPE or PP?",
        a: "This is confirmed with each enquiry. Contact us with your application and we will share the details of the current lot.",
      },
    ],
    featured: false,
    related: ["hdpe-reprocessed-grey", "pp-black", "plastic-reprocess-material"],
  },
  {
    slug: "hdpe-reprocessed-grey",
    name: "Reprocessed HDPE Plastic Granules",
    shortName: "Reprocessed HDPE",
    category: "hdpe",
    polymer: "HDPE",
    colourName: "Grey / mixed natural",
    swatch: "#A9ABA9",
    image: "/images/products/hdpe-reprocessed-grey.webp",
    imageAlt: "Heap of mottled grey reprocessed HDPE granules",
    summary: "Reprocessed HDPE from bottles and mixed HDPE, for pipes, conduits, sheets and crates.",
    description: [
      "Our reprocessed HDPE granules are produced from post-consumer HDPE such as shampoo bottles and mixed HDPE scrap. The low melt flow typical of HDPE suits extrusion, and some grades are also used for injection moulding.",
      "Typical applications include pipes, conduits, sheets and crates, depending on the grade.",
    ],
    mfi: { value: "0.5–2.0", unit: "g/10 min", condition: HDPE_MFI_CONDITION },
    density: { value: "0.94–0.96", unit: "g/cm³" },
    process: "Extrusion / injection moulding (depending on grade)",
    feedstock: "Shampoo bottles and mixed HDPE",
    applications: ["Pipes", "Conduits", "Sheets", "Crates"],
    suitability: [
      "Lower MFI grades are generally preferred for extrusion; higher MFI for injection moulding.",
      "Not offered for pressure-rated or potable-water pipes unless specifically confirmed.",
      ...commonSuitability.slice(0, 2),
    ],
    faqs: [
      {
        q: "Why is HDPE MFI tested at 190°C?",
        a: "HDPE is conventionally tested at 190°C with a 2.16 kg load, while PP is tested at 230°C. Always compare MFI values measured at the same condition.",
      },
      {
        q: "Can reprocessed HDPE be used for pipes?",
        a: "Reprocessed HDPE is commonly used for non-pressure pipes and conduits. Pressure and potable-water pipes have strict standards, so suitability must be confirmed for your specific product.",
      },
    ],
    featured: true,
    related: ["hdpe-blue", "pp-black", "plastic-reprocess-material"],
  },
  {
    slug: "pp-reprocessed-natural",
    name: "Reprocessed PP Granules",
    shortName: "Reprocessed PP",
    category: "pp",
    polymer: "PP",
    colourName: "Ivory / dull natural",
    swatch: "#E2D6BA",
    image: "/images/products/pp-reprocessed-natural.webp",
    imageAlt: "Heap of dull natural ivory reprocessed PP granules",
    summary: "General-purpose reprocessed PP for moulded products, ghamela/tasla and furniture.",
    description: [
      "Our general-purpose Reprocessed PP granules come from sorted chairs, crates and caps. They suit a wide range of everyday moulded products, including ghamela/tasla (construction pans) and plastic furniture.",
      "The dull natural colour can be used as it is or combined with masterbatch for darker shades.",
    ],
    mfi: { value: "10–20", unit: "g/10 min", condition: PP_MFI_CONDITION },
    density: { value: "0.90–0.91", unit: "g/cm³" },
    process: "Injection moulding",
    feedstock: "Plastic chairs, crates and caps",
    applications: ["General moulded products", "Ghamela / tasla", "Plastic furniture"],
    suitability: ["A versatile general-purpose grade for cost-sensitive products.", ...commonSuitability],
    faqs: [
      {
        q: "What is ghamela/tasla?",
        a: "Ghamela or tasla is the shallow pan widely used on Indian construction sites for carrying cement, sand and mortar. Reprocessed PP is a common material for it.",
      },
    ],
    featured: true,
    related: ["pp-natural-white", "pp-milky-white", "pp-black"],
  },
  {
    slug: "plastic-reprocess-material",
    name: "Plastic Reprocess Material",
    shortName: "Reprocess Material",
    category: "other",
    polymer: "TBC",
    polymerNote: "Polymer and specifications are confirmed with Excel Plastics for each lot.",
    colourName: "Mixed / as available",
    swatch: "linear-gradient(135deg,#1E4EB2 0 25%,#CE2026 25% 50%,#F2F0E8 50% 75%,#2E963E 75%)",
    image: "/images/products/plastic-reprocess-material.webp",
    imageAlt: "Assorted coloured reprocessed plastic granules: blue, red, milky white and green",
    summary: "Reprocess material in various colours and grades. Availability and specifications on enquiry.",
    description: [
      "Besides our regular grades, we supply plastic reprocess material that varies with available feedstock. Lots can differ in colour, polymer and grade.",
      "Tell us your application, preferred polymer and colour, and our team will tell you what is currently available.",
    ],
    applications: ["Confirmed on enquiry, based on the available lot"],
    suitability: [
      "Specifications vary by lot and are confirmed before supply.",
      ...commonSuitability,
    ],
    faqs: [
      {
        q: "How do I know what reprocess material is available?",
        a: "Availability changes with feedstock. Call, WhatsApp or send an enquiry with your requirement and we will share the current options.",
      },
    ],
    featured: false,
    related: ["hdpe-blue", "pp-reprocessed-natural", "hdpe-reprocessed-grey"],
  },
];

export const categoryLabels: Record<ProductCategory, string> = {
  pp: "PP Granules",
  hdpe: "HDPE Granules",
  other: "Other Reprocessed Materials",
};

export const polymerLabels = {
  PP: "PP",
  HDPE: "HDPE",
  TBC: "Polymer TBC",
} as const;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProducts(slugs: readonly string[]): Product[] {
  return slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
}

export const featuredProducts = products.filter((p) => p.featured);

/** Minimal, serialisable list for form dropdowns. */
export const productOptions = products.map((p) => ({ slug: p.slug, name: p.name, polymer: p.polymer }));

export const specDisclaimer =
  "Specifications shown are indicative reference ranges and may vary with material source and batch. Please confirm actual specifications, test conditions, availability and suitability with Excel Plastics before ordering.";
