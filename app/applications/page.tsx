import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { PolymerBadge } from "@/components/products/ProductBits";
import { ButtonLink } from "@/components/ui/Button";
import { applicationDisclaimer, applications } from "@/data/applications";
import { images } from "@/data/images";
import { getProducts } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Applications — Where Reprocessed PP & HDPE Granules Are Used",
  description:
    "Crates, buckets, furniture, drums, pipes, pallets, nursery pots and general injection moulding: see which reprocessed PP and HDPE granules suit each application.",
  path: "/applications",
});

export default function ApplicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Applications"
        title="Materials for Everyday and Industrial Plastic Products."
        intro="An overview of where reprocessed PP and HDPE granules are commonly used, and which Excel Plastics materials to consider for each."
        crumbs={[{ name: "Applications", path: "/applications" }]}
        image={images.custom}
      />

      <nav aria-label="Applications on this page" className="sticky top-[4.5rem] z-20 border-b border-line bg-ivory/95 backdrop-blur">
        <ul className="container-site flex gap-2 overflow-x-auto py-3 text-[0.85rem] font-semibold whitespace-nowrap">
          {applications.map((a) => (
            <li key={a.slug}>
              <a href={`#${a.slug}`} className="block rounded-sm border border-line bg-white px-3.5 py-1.5 text-navy hover:border-navy">
                {a.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="py-16 lg:py-20">
        <div className="container-site space-y-16 lg:space-y-24">
          {applications.map((a, i) => {
            const prods = getProducts(a.productSlugs);
            return (
              <section key={a.slug} id={a.slug} className="reveal grid scroll-mt-36 items-center gap-8 lg:grid-cols-2 lg:gap-14" aria-labelledby={`${a.slug}-title`}>
                <div className={`relative aspect-[4/3] overflow-hidden rounded ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={a.image} alt={a.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <div>
                  <p className="eyebrow">{a.polymers}</p>
                  <h2 id={`${a.slug}-title`} className="mt-3 text-[2.1rem]">
                    {a.title}
                  </h2>
                  <p className="mt-2 font-semibold text-navy">{a.summary}</p>
                  <p className="mt-4 text-[1.02rem] text-muted">{a.detail}</p>
                  <h3 className="mt-7 font-sans text-sm font-bold tracking-wider text-navy uppercase">Suggested materials</h3>
                  <ul className="mt-3 space-y-2">
                    {prods.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="group flex items-center gap-3 rounded-sm border border-line bg-white p-2.5 pr-4 hover:border-navy/40">
                          <Image src={p.image} alt="" width={44} height={44} className="h-11 w-11 rounded object-cover" />
                          <span className="flex-1 font-semibold text-navy">{p.name}</span>
                          <PolymerBadge polymer={p.polymer} />
                          <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-navy" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <section className="bg-cream py-16">
        <div className="container-site">
          <p className="flex gap-3 rounded-sm border border-gold/40 bg-white p-5 text-[0.95rem]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
            {applicationDisclaimer}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/request-sample" variant="primary" size="lg">
              Request Free Sample
            </ButtonLink>
            <ButtonLink href="/request-quote" variant="outline" size="lg">
              Discuss Your Application
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
