import Image from "next/image";
import { Info } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { images } from "@/data/images";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality & Specifications — MFI, Density, Moisture and Ash Explained",
  description:
    "What MFI, density, moisture, ash content and colour consistency mean for reprocessed PP and HDPE granules, and how to choose the right material for injection moulding, blow moulding or extrusion.",
  path: "/quality",
});

const processes = [
  {
    name: "Injection moulding",
    mfi: "Medium to high MFI (PP often ~8–25 g/10 min at 230°C/2.16 kg)",
    text: "Molten plastic is injected into a closed mould. Good flow fills thin walls and long flow paths. Typical products are crates, buckets, chairs, caps and housings.",
  },
  {
    name: "Blow moulding",
    mfi: "Low MFI (HDPE often below ~1 g/10 min at 190°C/2.16 kg)",
    text: "A molten tube (parison) is inflated inside a mould. It needs melt strength so the parison does not sag. Typical products are drums, jerry cans and bottles.",
  },
  {
    name: "Extrusion",
    mfi: "Low MFI (HDPE commonly ~0.2–2 g/10 min at 190°C/2.16 kg)",
    text: "Melt is pushed continuously through a die. It needs stable, viscous melt for steady dimensions. Typical products are pipes, conduits, sheets and profiles.",
  },
];

const qa = [
  {
    q: "What is MFI in plastic granules?",
    a: "MFI (Melt Flow Index) is the mass of molten plastic, in grams, that flows through a standard die in 10 minutes under a set temperature and load. It shows how easily the material flows. Higher MFI means easier flow; lower MFI means a more viscous melt.",
  },
  {
    q: "Why are PP and HDPE tested at different conditions?",
    a: "By convention PP is tested at 230°C / 2.16 kg and HDPE at 190°C / 2.16 kg, reflecting their different melting behaviour. An MFI figure is only meaningful with its test condition, so always compare values measured under the same condition.",
  },
  {
    q: "What MFI is suitable for injection moulding?",
    a: "Many PP injection-moulding jobs use roughly 8–25 g/10 min (230°C / 2.16 kg). Thin-wall parts and long flow paths need higher MFI, while thick, impact-loaded parts often use lower MFI. Confirm with a trial on your own mould.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & specifications"
        title="Understand the Material Before You Buy."
        intro="A practical guide to the properties that matter when choosing reprocessed PP and HDPE granules, and how to read the specifications on our product pages."
        crumbs={[{ name: "Quality", path: "/quality" }]}
        image={images.quality}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <article className="prose-site max-w-none text-[1.03rem]">
            <p className="flex gap-3 rounded-sm border border-gold/40 bg-gold/10 p-4 text-[0.95rem]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                The MFI and density values on this website are <strong>indicative reference ranges</strong> for each type of material, not certified results for a specific batch. Where your application requires it, ask for batch-specific information before ordering.
              </span>
            </p>

            <h2 id="mfi">Melt Flow Index (MFI)</h2>
            <p>
              <strong>MFI measures how easily molten plastic flows.</strong> It is the weight in grams of polymer pushed through a standard die in 10 minutes, at a set temperature and load. It is the most widely used single figure for comparing grades.
            </p>
            <ul>
              <li>
                <strong>PP</strong> is conventionally tested at <strong>230°C / 2.16 kg</strong>.
              </li>
              <li>
                <strong>HDPE</strong> is conventionally tested at <strong>190°C / 2.16 kg</strong> (some blow and pipe grades are quoted at 190°C / 5 kg).
              </li>
              <li>An MFI value means little without its test condition. Only compare numbers measured the same way.</li>
              <li>Higher MFI means easier flow, which helps thin-wall injection moulding. Lower MFI means a stronger, more viscous melt, which suits extrusion and blow moulding.</li>
            </ul>

            <h2 id="density">Density</h2>
            <p>
              <strong>Density helps confirm which polymer you have.</strong> PP is typically about <strong>0.90–0.91 g/cm³</strong> and HDPE about <strong>0.94–0.96 g/cm³</strong>. Both float on water, which is used in recycling to separate them from heavier plastics. Values well above these ranges can point to fillers or contamination.
            </p>

            <h2 id="moisture">Moisture</h2>
            <p>
              PP and HDPE absorb very little water, but recycled granules can carry <strong>surface moisture</strong> from washing or storage. Excess moisture can cause bubbles, silver streaks and surface defects. Store bags dry, and dry the material if your process is sensitive.
            </p>

            <h2 id="ash">Ash content</h2>
            <p>
              <strong>Ash content is the inorganic residue left after burning a sample</strong>, such as fillers, pigments or dirt. For recycled material it is a useful indicator of purity and filler level, both of which affect strength, density and appearance.
            </p>

            <h2 id="colour">Colour consistency</h2>
            <p>
              Recycled feedstock varies, so <strong>shade can differ between lots</strong>. For visible products, compare samples against your reference part. Darker colours such as black are the most forgiving. Natural and white grades show variation most.
            </p>

            <h2 id="processing">Processing compatibility</h2>
            <p>Each conversion process needs different flow behaviour:</p>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded">
              <Image src="/images/products/pp-natural-white.webp" alt="Natural white PP granules" fill sizes="320px" className="object-cover" />
            </div>
            <nav aria-label="On this page" className="rounded border border-line bg-white p-5">
              <p className="text-sm font-bold tracking-wider text-navy uppercase">On this page</p>
              <ul className="mt-3 space-y-2 text-[0.93rem]">
                {[
                  ["mfi", "Melt Flow Index"],
                  ["density", "Density"],
                  ["moisture", "Moisture"],
                  ["ash", "Ash content"],
                  ["colour", "Colour consistency"],
                  ["processing", "Processing compatibility"],
                  ["questions", "Common questions"],
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="text-muted hover:text-navy">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <div className="container-site mt-4">
          <div className="grid gap-6 md:grid-cols-3">
            {processes.map((p) => (
              <div key={p.name} className="reveal rounded border border-line bg-white p-7">
                <h3 className="text-[1.5rem]">{p.name}</h3>
                <p className="mt-2 text-[0.85rem] font-bold text-gold-deep">{p.mfi}</p>
                <p className="mt-3 text-[0.95rem] text-muted">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[0.85rem] text-muted">Ranges are general industry guidance. The right grade depends on your part, mould, machine and end use.</p>
        </div>
      </section>

      <section id="questions" className="scroll-mt-28 bg-cream py-16 lg:py-20">
        <div className="container-site max-w-4xl">
          <h2 className="text-[2.2rem]">Common questions</h2>
          <div className="mt-8 space-y-4">
            {qa.map((f) => (
              <div key={f.q} className="rounded border border-line bg-white p-6">
                <h3 className="font-sans text-[1.08rem] font-bold">{f.q}</h3>
                <p className="mt-2 text-muted">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/products" variant="primary" size="lg">
              Compare products
            </ButtonLink>
            <ButtonLink href="/request-sample" variant="outline" size="lg">
              Request a sample to test
            </ButtonLink>
          </div>
        </div>
        <JsonLd data={faqJsonLd(qa)} />
      </section>
    </>
  );
}
