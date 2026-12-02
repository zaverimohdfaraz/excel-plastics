import type { FaqGroup } from "@/types";
import { company } from "./company";

export const faqGroups: FaqGroup[] = [
  {
    id: "general",
    title: "General",
    items: [
      {
        q: "What does Excel Plastics specialise in?",
        a: "Excel Plastics specialises in reprocessed (recycled) PP and HDPE plastic granules for plastic product manufacturers. Our range includes natural white, milky white, red, green and black PP, reprocessed HDPE, and other reprocessed materials.",
      },
      {
        q: "How much experience does Excel Plastics have?",
        a: `Excel Plastics is a family-led business with over ${company.experienceYears} years of experience in the plastics industry. It is run by ${company.family.join(", ")}.`,
      },
      {
        q: "Where is Excel Plastics located?",
        a: `We are at ${company.address.oneLine}. Use the map on our contact page for directions.`,
      },
    ],
  },
  {
    id: "products",
    title: "Products",
    items: [
      {
        q: "What are reprocessed PP granules?",
        a: "Reprocessed PP granules are made by sorting, cleaning, melting and re-pelletising used or scrap polypropylene, such as crates, chairs and caps. They are used by injection moulders as a cost-effective alternative or blend partner to virgin PP.",
      },
      {
        q: "What are reprocessed HDPE granules?",
        a: "Reprocessed HDPE granules are produced from used high-density polyethylene, such as shampoo bottles and mixed HDPE scrap. HDPE typically has a low MFI and is commonly used for extrusion products like non-pressure pipes and conduits, and for some moulded products.",
      },
      {
        q: "What is MFI?",
        a: "MFI (Melt Flow Index) measures how easily a molten plastic flows, in grams per 10 minutes, under a set temperature and load. PP is usually tested at 230°C / 2.16 kg and HDPE at 190°C / 2.16 kg. A higher MFI means easier flow, which suits thin-wall injection moulding. A lower MFI suits extrusion and blow moulding.",
      },
      {
        q: "What MFI is suitable for injection moulding?",
        a: "Many PP injection-moulding applications use materials roughly in the 8–25 g/10 min range (230°C / 2.16 kg). The right MFI depends on the part design, wall thickness, flow length and machine, so we recommend testing a sample.",
      },
      {
        q: "What is the difference between PP and HDPE?",
        a: "PP (polypropylene) is lighter (about 0.90–0.91 g/cm³), stiffer and handles heat well, which makes it common for injection-moulded crates, buckets and furniture. HDPE (high-density polyethylene) is denser (about 0.94–0.96 g/cm³), tough and chemically resistant, and is common in pipes, drums and bottles.",
      },
      {
        q: "Can colours be customised?",
        a: "Custom colour requirements can be discussed. Availability depends on feedstock, so share your target shade and quantity and we will confirm what is possible.",
      },
      {
        q: "Can MFI requirements be discussed?",
        a: "Yes. Tell us the MFI range and test condition your process needs, and we will advise on suitable material, subject to availability and confirmation.",
      },
    ],
  },
  {
    id: "purchasing",
    title: "Purchasing",
    items: [
      {
        q: "Are free samples available?",
        a: "Yes. Free samples are available, subject to material availability and confirmation by Excel Plastics. Use the Request Free Sample form, or call or WhatsApp us.",
      },
      {
        q: "What is the minimum order quantity?",
        a: "The MOQ is discussed on enquiry and depends on the product and current availability.",
      },
      {
        q: "What is the standard packing?",
        a: "Packing is confirmed on enquiry. 25 kg bags are a common option in the industry, but please confirm packing for your order.",
      },
      {
        q: "How can I obtain a quotation?",
        a: "Submit the Request a Quote form with your product, quantity and application, or call or WhatsApp us. Pricing is shared on enquiry and is not published on the website.",
      },
      {
        q: "Do you provide delivery?",
        a: "Delivery arrangements are discussed on enquiry, based on your location and order.",
      },
      {
        q: "How can I contact Excel Plastics?",
        a: `Call or WhatsApp ${company.owner} on ${company.primaryPhone}, email ${company.email}, or use the enquiry form on our contact page.`,
      },
    ],
  },
];

export const homeFaqs = [
  faqGroups[1].items[0],
  faqGroups[1].items[2],
  faqGroups[1].items[4],
  faqGroups[2].items[0],
  faqGroups[2].items[1],
  faqGroups[2].items[3],
];
