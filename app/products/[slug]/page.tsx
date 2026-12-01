import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Info, Phone, Package, Palette, Gauge } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PolymerBadge, RecycledBadge, Swatch } from "@/components/products/ProductBits";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { company } from "@/data/company";
import { getProduct, getProducts, polymerLabels, products, specDisclaimer } from "@/data/products";
import { faqJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product not found", robots: { index: false } };
  const polymer = p.polymer === "TBC" ? "" : ` ${p.polymer}`;
  return pageMetadata({
    title: `${p.name} — Reprocessed${polymer} Granules`,
    description: `${p.summary} Indicative specs, applications and free samples from ${company.name}, Mumbai.`.slice(0, 160),
    path: `/products/${p.slug}`,
    image: { src: p.image, width: 1024, height: 1024, alt: p.imageAlt },
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = getProducts(p.related);
  const specRows: [string, string][] = [
    ["Polymer", p.polymer === "TBC" ? "To be confirmed" : polymerLabels[p.polymer]],
    ["Material", "Reprocessed (recycled)"],
    ["Colour", p.colourName],
    ["MFI", p.mfi ? `${p.mfi.value} ${p.mfi.unit}` : "To be confirmed"],
    ["Test condition", p.mfi?.condition ?? "To be confirmed"],
    ["Density", p.density ? `${p.density.value} ${p.density.unit}` : "To be confirmed"],
    ["Processing", p.process ?? "Confirmed on enquiry"],
    ["Feedstock", p.feedstock ?? "Varies by lot"],
    ["Packing", company.policies.packing],
    ["MOQ", company.policies.moq],
    ["Pricing", company.policies.pricing],
  ];

  return (
    <>
      <section className="border-b border-line bg-cream">
        <div className="container-site py-6">
          <Breadcrumbs
            items={[
              { name: "Products", path: "/products" },
              { name: p.name, path: `/products/${p.slug}` },
            ]}
          />
        </div>
        <div className="container-site grid gap-10 pb-14 lg:grid-cols-2 lg:gap-14 lg:pb-20">
          <div>
            <div className="relative aspect-square overflow-hidden rounded border border-line bg-white">
              <Image src={p.image} alt={p.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <span className="absolute top-4 left-4 flex gap-2">
                <PolymerBadge polymer={p.polymer} />
                <RecycledBadge />
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <p className="eyebrow">{p.polymer === "TBC" ? "Reprocessed granules" : `Reprocessed ${p.polymer} granules`}</p>
            <h1 className="mt-3 text-[2.4rem] sm:text-[3rem]">{p.name}</h1>
            <p className="mt-4 text-[1.1rem] text-muted">{p.summary}</p>
            {p.polymerNote ? (
              <p className="mt-4 flex gap-2 rounded-sm border border-gold/40 bg-gold/10 p-3 text-[0.9rem]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                {p.polymerNote}
              </p>
            ) : null}

            <dl className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded border border-line bg-white p-4">
                <dt className="flex items-center gap-1.5 text-[0.8rem] font-bold tracking-wider text-muted uppercase">
                  <Gauge className="h-3.5 w-3.5" aria-hidden="true" /> MFI
                </dt>
                <dd className="mt-1 font-serif text-2xl text-navy">{p.mfi?.value ?? "TBC"}</dd>
                <dd className="text-[0.75rem] text-muted">{p.mfi ? `${p.mfi.unit} · ${p.mfi.condition}` : "confirmed on enquiry"}</dd>
              </div>
              <div className="rounded border border-line bg-white p-4">
                <dt className="flex items-center gap-1.5 text-[0.8rem] font-bold tracking-wider text-muted uppercase">
                  <Package className="h-3.5 w-3.5" aria-hidden="true" /> Density
                </dt>
                <dd className="mt-1 font-serif text-2xl text-navy">{p.density?.value ?? "TBC"}</dd>
                <dd className="text-[0.75rem] text-muted">{p.density?.unit ?? "confirmed on enquiry"}</dd>
              </div>
              <div className="col-span-2 rounded border border-line bg-white p-4 sm:col-span-1">
                <dt className="flex items-center gap-1.5 text-[0.8rem] font-bold tracking-wider text-muted uppercase">
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" /> Colour
                </dt>
                <dd className="mt-2 text-[0.95rem] font-semibold text-navy">
                  <Swatch color={p.swatch} label={p.colourName} />
                </dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ButtonLink href={`/request-sample?product=${p.slug}`} variant="primary" size="lg">
                Request Free Sample
              </ButtonLink>
              <ButtonLink href={`/request-quote?product=${p.slug}`} variant="outline" size="lg">
                Request Product Quote
              </ButtonLink>
              <ButtonLink href={whatsappLink("product", p.name)} variant="whatsapp" size="lg">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp Enquiry
              </ButtonLink>
              <ButtonLink href={telLink()} variant="ghost" size="lg" className="border border-line bg-white">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {company.primaryPhone}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-[2rem]">About this material</h2>
            <div className="mt-4 space-y-4 text-[1.02rem]">
              {p.description.map((d) => (
                <p key={d.slice(0, 24)}>{d}</p>
              ))}
            </div>

            <h2 className="mt-12 text-[2rem]">Technical specifications</h2>
            <div className="mt-5 overflow-hidden rounded border border-line">
              <table className="w-full text-left text-[0.95rem]">
                <caption className="sr-only">Indicative technical specifications for {p.name}</caption>
                <thead className="bg-navy text-ivory">
                  <tr>
                    <th scope="col" className="w-2/5 px-5 py-3 font-semibold">Property</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-white">
                  {specRows.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className="px-5 py-3 font-semibold text-navy">{k}</th>
                      <td className={`px-5 py-3 ${v.startsWith("To be") || v.includes("enquiry") ? "text-muted" : ""}`}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 flex gap-2 text-[0.85rem] text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {specDisclaimer} Batch-specific laboratory data is shared only when available and verified.
            </p>

            <h2 className="mt-12 text-[2rem]">Typical applications</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.applications.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-sm border border-line bg-white px-4 py-3 font-semibold text-navy">
                  <Check className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" /> {a}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-[2rem]">Material suitability notes</h2>
            <ul className="mt-4 space-y-2.5">
              {p.suitability.map((s) => (
                <li key={s} className="flex gap-3 text-[0.98rem]">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-[2rem]">Product questions</h2>
            <div className="mt-5 divide-y divide-line rounded border border-line bg-white">
              {p.faqs.map((f) => (
                <details key={f.q} className="group px-5 py-4" open>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-xl text-gold-deep transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-[0.96rem] text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded bg-navy p-7 text-ivory">
              <h2 className="text-[1.6rem] text-ivory">Custom colour or MFI?</h2>
              <p className="mt-3 text-[0.95rem] text-ivory/80">
                Need a different shade, a tighter MFI range or a regular monthly supply? Share your requirement and we will confirm what is possible.
              </p>
              <ButtonLink href={`/request-quote?product=${p.slug}`} variant="gold" className="mt-5 w-full">
                Discuss your requirement
              </ButtonLink>
            </div>
            <div className="rounded border border-line bg-white p-7">
              <h2 className="font-sans text-[1.05rem] font-bold text-navy">Packing & commercial terms</h2>
              <dl className="mt-4 space-y-3 text-[0.93rem]">
                {[
                  ["Free samples", company.policies.freeSamples],
                  ["Packing", company.policies.packing],
                  ["MOQ", company.policies.moq],
                  ["Delivery", company.policies.delivery],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold text-navy">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded border border-line bg-cream p-7">
              <p className="font-semibold text-navy">Talk to {company.owner}</p>
              <a href={telLink()} className="mt-1 block font-serif text-2xl text-navy hover:text-gold-deep">
                {company.primaryPhone}
              </a>
              <a
                href={whatsappLink("product", p.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-[#187a42] hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp about this product
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[2rem]">Related products</h2>
            <Link href="/products" className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-gold-deep">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to product catalogue
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={[productJsonLd(p), faqJsonLd(p.faqs)]} />
    </>
  );
}
