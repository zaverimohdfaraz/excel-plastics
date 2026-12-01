import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { faqGroups } from "@/data/faqs";
import { images } from "@/data/images";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ — Reprocessed PP & HDPE Granules, MFI, Samples and Ordering",
  description:
    "Answers about Excel Plastics, reprocessed PP and HDPE granules, MFI, PP vs HDPE, custom colours, free samples, MOQ, packing, quotations and delivery.",
  path: "/faq",
});

export default function FaqPage() {
  const all = faqGroups.flatMap((g) => g.items);
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions."
        intro="Direct answers about our materials, specifications and how to buy. Can't find your question? Call or WhatsApp us."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        image={images.about}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex gap-2 lg:flex-col">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="block rounded-sm border border-line bg-white px-4 py-2.5 font-semibold text-navy hover:border-navy/40">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} className="scroll-mt-28" aria-labelledby={`${g.id}-h`}>
                <h2 id={`${g.id}-h`} className="text-[2rem]">
                  {g.title}
                </h2>
                <div className="mt-5 divide-y divide-line rounded border border-line bg-white">
                  {g.items.map((f) => (
                    <details key={f.q} className="group px-6 py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[1.03rem] font-semibold text-navy [&::-webkit-details-marker]:hidden">
                        <h3 className="font-sans text-[1.03rem] font-semibold">{f.q}</h3>
                        <span className="text-2xl leading-none text-gold-deep transition group-open:rotate-45" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-muted">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Ask us a question
              </ButtonLink>
              <ButtonLink href="/request-sample" variant="outline" size="lg">
                Request Free Sample
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd(all)} />
    </>
  );
}
