import { absoluteUrl, company } from "@/data/company";
import { products } from "@/data/products";

/** Concise, factual site summary for AI/answer engines. Not a ranking guarantee. */
export function GET() {
  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.description}`,
    "",
    `- Location: ${company.address.oneLine}`,
    `- Phone / WhatsApp: ${company.primaryPhone} (${company.owner})`,
    `- Email: ${company.email}`,
    "- Free samples: available, subject to availability and confirmation",
    "- Pricing, MOQ, packing and delivery: confirmed on enquiry (no public prices)",
    "- Specifications on the site are indicative reference ranges, not batch test results",
    "",
    "## Key pages",
    `- [Products](${absoluteUrl("/products")}): full catalogue with comparison table`,
    `- [About](${absoluteUrl("/about")}): family-led business, 25+ years`,
    `- [Quality](${absoluteUrl("/quality")}): MFI, density, moisture, ash explained`,
    `- [Process](${absoluteUrl("/recycling-process")}): how scrap becomes granules`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    "",
    "## Products",
    ...products.map(
      (p) =>
        `- [${p.name}](${absoluteUrl(`/products/${p.slug}`)}): ${p.polymer === "TBC" ? "polymer confirmed on enquiry" : p.polymer}${
          p.mfi ? `, indicative MFI ${p.mfi.value} ${p.mfi.unit} @ ${p.mfi.condition}` : ""
        }. ${p.summary}`,
    ),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
