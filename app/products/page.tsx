import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { densityText, PolymerBadge } from "@/components/products/ProductBits";
import { StaticProductGrid } from "@/components/products/StaticProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { images } from "@/data/images";
import { products, specDisclaimer } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Product Catalogue — Reprocessed PP & HDPE Granules",
  description:
    "Browse Excel Plastics' reprocessed plastic granules: natural white, milky white, red, green and black PP, reprocessed HDPE, blue granules and reprocess material. Indicative MFI and density for each.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title="Reprocessed PP & HDPE Plastic Granules"
        intro="Nine materials in multiple colours, each with a detailed technical page. Filter by polymer or colour, compare indicative specifications, and request a free sample."
        crumbs={[{ name: "Products", path: "/products" }]}
        image={images.hero}
      >
        <ButtonLink href="/request-sample" variant="gold">
          Request Free Sample
        </ButtonLink>
        <ButtonLink href="/request-quote" variant="outline-light">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <p className="mb-8 flex gap-3 rounded-sm border border-gold/40 bg-gold/10 p-4 text-[0.92rem] text-ink">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>{specDisclaimer}</span>
          </p>
          <Suspense fallback={<StaticProductGrid products={products} />}>
            <ProductCatalog products={products} full />
          </Suspense>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Compare"
            title="Side-by-Side Comparison"
            intro="Indicative reference values. PP MFI is measured at 230°C / 2.16 kg and HDPE MFI at 190°C / 2.16 kg."
          />
          <div className="mt-10 overflow-x-auto rounded border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-[0.92rem]">
              <caption className="sr-only">Indicative specifications of Excel Plastics reprocessed granules</caption>
              <thead className="bg-navy text-ivory">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Product</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Polymer</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">MFI (g/10 min)</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Density</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Processing</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Typical uses</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((p) => (
                  <tr key={p.slug} className="align-top hover:bg-ivory">
                    <th scope="row" className="px-5 py-4 font-semibold">
                      <Link href={`/products/${p.slug}`} className="flex items-center gap-3 text-navy hover:text-gold-deep">
                        <Image src={p.image} alt="" width={40} height={40} className="h-10 w-10 rounded object-cover" />
                        {p.name}
                      </Link>
                    </th>
                    <td className="px-5 py-4">
                      <PolymerBadge polymer={p.polymer} />
                    </td>
                    <td className="px-5 py-4">{p.mfi ? `${p.mfi.value}` : "TBC"}</td>
                    <td className="px-5 py-4">{p.density ? densityText(p) : "TBC"}</td>
                    <td className="px-5 py-4">{p.process ?? "On enquiry"}</td>
                    <td className="px-5 py-4 text-muted">{p.applications.join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.85rem] text-muted">
            TBC = to be confirmed for the current lot. All values are indicative, not guaranteed.
          </p>
        </div>
      </section>
    </>
  );
}
