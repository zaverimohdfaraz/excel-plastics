import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  Factory,
  FlaskConical,
  Gauge,
  Handshake,
  MessageSquareText,
  Palette,
  Phone,
  Recycle,
  ScanSearch,
  Search,
  Droplets,
  Send,
  Truck,
} from "lucide-react";
import { ContactDetails, MapEmbed } from "@/components/contact/LocationBlock";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { StaticProductGrid } from "@/components/products/StaticProductGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/Section";
import { applications } from "@/data/applications";
import { company } from "@/data/company";
import { homeFaqs } from "@/data/faqs";
import { galleryImages } from "@/data/gallery";
import { factory, images, machines, stock } from "@/data/images";
import { featuredProducts, productOptions, products } from "@/data/products";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Reprocessed PP & HDPE Plastic Granules Supplier in Mumbai",
  description:
    "Excel Plastics, Sewree, Mumbai: 25+ years supplying reprocessed PP and HDPE plastic granules in natural, milky white, red, green, black and grey. Free samples available.",
  path: "/",
});

const heroLine = [
  { icon: ScanSearch, title: "Sorting & segregation", text: "By polymer and colour, contaminants removed" },
  { icon: Droplets, title: "Washing & drying", text: "Clean, dry flakes for stable processing" },
  { icon: Factory, title: "Extrusion & pelletising", text: "Melted, filtered and cut into uniform granules" },
  { icon: Gauge, title: "Inspection", text: "Appearance, colour and consistency checks" },
  { icon: Truck, title: "Packing & dispatch", text: "Packed and delivered as agreed" },
];

const operations = [
  { title: "PP feedstock", text: "Used PP caps, buckets, crates and chairs, sorted by colour and grade.", image: stock.caps, href: "/recycling-process" },
  { title: "Crushing & washing", text: "Heavy-duty crushers and washing turn sorted PP into clean regrind.", image: machines.crusherBlue, href: "/recycling-process" },
  { title: "Extrusion & pelletising", text: "Regrind is melted, cooled as strands and cut into uniform granules.", image: factory.lineHopper, href: "/recycling-process" },
  { title: "Godown & dispatch", text: "Granules packed in white PP sacks, stored and dispatched as agreed.", image: stock.truckLoaded, href: "/contact" },
];

const heroFigures: [string, string][] = [
  [`${company.experienceYears}+`, "Years in plastics"],
  [String(products.length), "Product grades"],
  ["8", "Colour options"],
  ["PP & HDPE", "Reprocessed polymers"],
];

const reasons = [
  { icon: BadgeCheck, title: "Over 25 years of experience", text: "A family business that has worked with moulders and manufacturers for more than two decades." },
  { icon: Recycle, title: "Reprocessed material specialists", text: "Our focus is recycled PP and HDPE, so we understand the feedstock, colours and grades." },
  { icon: Palette, title: "Multiple colour options", text: "Natural, milky white, red, green, black, blue and grey, plus custom colour discussions." },
  { icon: Gauge, title: "Custom MFI discussions", text: "Tell us your process and MFI target, and we will advise on suitable material." },
  { icon: FlaskConical, title: "Free samples", text: "Trial the material on your own machine before you commit to an order." },
  { icon: Handshake, title: "Buyer-focused support", text: "Direct access to the owners by phone and WhatsApp, with clear answers on MOQ, packing and delivery." },
];

const feedstock = [
  "Old plastic chairs",
  "Shampoo bottles",
  "Plastic crates",
  "Plastic caps and tops",
  "Post-consumer plastic scrap",
  "Post-industrial plastic scrap",
];

const processSteps = [
  { n: "01", title: "Material sourcing", text: "Post-consumer and post-industrial PP and HDPE scrap is collected." },
  { n: "02", title: "Sorting & segregation", text: "Material is separated by polymer and colour, and contaminants are removed." },
  { n: "03", title: "Material processing", text: "Sorted plastic is crushed, washed and dried for processing." },
  { n: "04", title: "Granule formation", text: "Clean material is melted, filtered and cut into uniform granules." },
  { n: "05", title: "Material inspection", text: "Granules are checked for appearance, colour and consistency." },
  { n: "06", title: "Packing & dispatch", text: "Material is packed and dispatched as agreed with the buyer." },
];

const buyerProperties = [
  { title: "Melt Flow Index (MFI)", text: "How easily the melt flows. PP is tested at 230°C / 2.16 kg and HDPE at 190°C / 2.16 kg." },
  { title: "Density", text: "About 0.90–0.91 g/cm³ for PP and 0.94–0.96 g/cm³ for HDPE. It helps confirm the polymer." },
  { title: "Colour consistency", text: "Important for visible products. Compare samples against your reference shade." },
  { title: "Moisture content", text: "Excess moisture can cause surface defects and bubbles during processing." },
  { title: "Ash content", text: "Shows inorganic residue such as fillers or dirt, which matters in recycled material." },
  { title: "Processing suitability", text: "Injection moulding, blow moulding and extrusion each need different flow behaviour." },
];

const buyingSteps = [
  { icon: Search, title: "Tell us your requirement", text: "Product, colour, MFI, application and quantity, by form, phone or WhatsApp." },
  { icon: MessageSquareText, title: "Discuss suitable material", text: "We suggest suitable material and confirm specifications and availability." },
  { icon: FlaskConical, title: "Trial a free sample", text: "Run the sample on your machine and confirm it suits your product." },
  { icon: Send, title: "Receive your quotation", text: "Pricing, MOQ, packing and delivery confirmed directly with you." },
];

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep">
        <Image src={images.hero.src} alt={images.hero.alt} fill preload sizes="100vw" className="-z-20 -scale-x-100 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/80 to-navy-deep/0 lg:via-navy-deep/70" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-navy-deep/70 to-transparent" />
        <div className="container-site py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl animate-rise">
            <p className="eyebrow !text-gold">Reprocessed PP &amp; HDPE · Sewree, Mumbai</p>
            <h1 className="mt-5 text-[2.4rem] text-ivory sm:text-[3.1rem] lg:text-[3.5rem]">
              Quality Reprocessed Plastic Granules for Industrial Applications.
            </h1>
            <p className="mt-6 max-w-xl text-[1.15rem] leading-relaxed text-ivory/90">
              Over 25 years of experience, now backed by modern processing and digital ordering. Recycled PP and HDPE granules, consistent grades and free samples for manufacturers.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="/products" variant="gold" size="lg">
                Explore Products <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/request-sample" variant="outline-light" size="lg">
                Request Free Sample
              </ButtonLink>
              <a href={telLink()} className="inline-flex h-13 items-center gap-2 px-2 font-semibold text-ivory hover:text-gold">
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" /> {company.primaryPhone}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-ivory/10 bg-navy-deep/85 backdrop-blur-sm">
          <ol className="container-site grid grid-cols-2 gap-y-4 py-5 sm:grid-cols-3 lg:grid-cols-5">
            {heroLine.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-3 text-[0.92rem] font-semibold text-ivory/90">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/60 text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {title}
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-ivory/10 bg-navy-deep">
          <dl className="container-site grid grid-cols-2 lg:grid-cols-4">
            {heroFigures.map(([value, label]) => (
              <div key={label} className="border-ivory/10 py-6 pr-4 lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-[2.1rem] leading-none font-semibold text-ivory">{value}</dd>
                <dd className="mt-1.5 text-[0.85rem] tracking-wide text-ivory/65 uppercase">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4 — Products */}
      <section id="products" className="bg-cream py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our range"
              title="Explore Our Reprocessed Plastic Granules."
              intro="Recycled PP and HDPE in multiple colours. Every product has a detailed technical page with indicative MFI, density, processing and applications."
            />
            <ButtonLink href="/products" variant="outline" className="shrink-0">
              View full catalogue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-10">
            <Suspense fallback={<StaticProductGrid products={featuredProducts.slice(0, 6)} />}>
              <ProductCatalog products={featuredProducts.slice(0, 6)} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Operations band — production, storage, dispatch */}
      <section aria-labelledby="ops-title" className="bg-white py-16 lg:py-20">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Inside our operations</p>
              <h2 id="ops-title" className="mt-3 text-[1.85rem] sm:text-[2.3rem]">
                From PP Scrap to Ready Material, Under One Roof.
              </h2>
            </div>
            <ButtonLink href="/gallery" variant="outline" className="shrink-0">
              View gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {operations.map((o) => (
              <li key={o.title} className="reveal group">
                <Link href={o.href} className="block">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-cream">
                    <Image src={o.image.src} alt={o.image.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-4 block border-l-2 border-gold pl-4">
                    <span className="block font-serif text-[1.3rem] font-semibold text-navy">{o.title}</span>
                    <span className="mt-1 block text-[0.95rem] text-muted">{o.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 — Applications */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Applications"
            title="Materials Designed for Diverse Plastic Applications."
            intro="Where reprocessed PP and HDPE are commonly used. Suitability always depends on grade and end-use."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((a) => (
              <li key={a.slug} className="reveal">
                <Link href={`/applications#${a.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded bg-navy-deep">
                  <Image
                    src={a.image}
                    alt={a.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-60"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/30 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-5">
                    <span className="block font-serif text-[1.4rem] leading-tight text-ivory">{a.title}</span>
                    <span className="mt-1 block text-[0.85rem] text-ivory/80">{a.polymers}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-[0.82rem] font-bold text-gold">
                      Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — About */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Image src={images.about.src} alt={images.about.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
          <div className="reveal">
            <SectionHeading eyebrow="About Excel Plastics" title="Experience, Reliability and a Commitment to Quality." />
            <div className="mt-6 space-y-4 text-[1.03rem]">
              <p>
                Excel Plastics is a family-led plastic materials business in Sewree, Mumbai. For over 25 years we have supplied reprocessed plastic granules to manufacturers who need dependable material at a sensible cost.
              </p>
              <p>
                The business is run by <strong className="text-navy">Junaid Zaveri</strong>, together with <strong className="text-navy">Faisal Zaveri</strong> and{" "}
                <strong className="text-navy">Faraz Zaveri</strong>. We focus on recycled PP and HDPE, and we take time to understand each buyer&apos;s product, process and quality expectations before recommending material.
              </p>
            </div>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {["Family-led, owner-managed", "Reprocessed PP & HDPE focus", "Free samples for trials", "Direct phone & WhatsApp access"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-[0.95rem] font-semibold text-navy">
                  <BadgeCheck className="h-4 w-4 text-gold-deep" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="primary" className="mt-8">
              Discover Our Story <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Heritage + technology */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Tradition, now with technology"
            title="Twenty-Five Years of Trade. Now Online."
            intro="The same family, the same direct relationships and the same material knowledge, now with digital tools that make choosing and ordering material faster."
          />
          <div className="mt-12 grid border border-line bg-white md:grid-cols-2">
            <div className="reveal p-8 sm:p-10 md:border-r md:border-line">
              <p className="eyebrow">Built over 25 years</p>
              <h3 className="mt-3 text-[1.6rem]">The way we have always worked</h3>
              <ul className="mt-6 space-y-4">
                {[
                  ["Family-run", "Owners who know the material and answer the phone themselves."],
                  ["Relationships first", "Long-standing dealings with moulders and manufacturers across the trade."],
                  ["Hands-on knowledge", "Sorting, colours and grades learned through years of daily work."],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-gold pl-4">
                    <p className="font-semibold text-navy">{t}</p>
                    <p className="text-[0.95rem] text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal border-t border-line p-8 sm:p-10 md:border-t-0">
              <p className="eyebrow">What&apos;s new</p>
              <h3 className="mt-3 text-[1.6rem]">The way you can work with us today</h3>
              <ul className="mt-6 space-y-4">
                {[
                  ["Online product catalogue", "Every grade with indicative MFI, density, processing and applications."],
                  ["Technical product pages", "Specification tables and suitability notes before you call."],
                  ["Instant enquiries", "Request samples and quotations online, or send a pre-filled WhatsApp message."],
                ].map(([t, d]) => (
                  <li key={t} className="border-l-2 border-navy pl-4">
                    <p className="font-semibold text-navy">{t}</p>
                    <p className="text-[0.95rem] text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Why Excel Plastics */}
      <section className="bg-navy py-20 text-ivory lg:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Excel Plastics"
            title="A Dependable Partner for Recycled Materials."
            tone="dark"
            intro="Six practical reasons manufacturers work with us. We make no certification claims and no exaggerated promises."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal bg-navy p-7 sm:p-8">
                <Icon className="h-8 w-8 text-gold" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-5 text-[1.45rem] text-ivory">{title}</h3>
                <p className="mt-2 text-[0.96rem] text-ivory/75">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 — Material sourcing */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="reveal grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded">
              <Image src={stock.caps.src} alt={stock.caps.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded">
              <Image src={stock.scrapSack.src} alt={stock.scrapSack.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded">
              <Image src={stock.shreddedSorting.src} alt={stock.shreddedSorting.alt} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
          <div className="reveal">
            <SectionHeading eyebrow="Material sourcing" title="Good Granules Start With the Right Scrap." />
            <p className="mt-5 text-[1.03rem]">
              Our main focus is polypropylene (PP). We reprocess everyday PP and HDPE items into granules for further manufacturing. Careful sorting by polymer and colour, and removal of contaminants, decide how consistent the final granules will be.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {feedstock.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-sm border border-line bg-white px-4 py-3 text-[0.95rem] font-semibold text-navy">
                  <Recycle className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8 — Process journey */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our process"
              title="From Plastic Scrap to Reprocessed Granules."
              intro="A clear, six-stage journey from collected scrap to packed granules ready for your machines."
            />
            <ButtonLink href="/recycling-process" variant="outline" className="shrink-0">
              See the full process <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ol className="mt-12 grid gap-0 border-t border-line md:grid-cols-3 lg:grid-cols-6">
            {processSteps.map((s) => (
              <li key={s.n} className="reveal relative border-b border-line py-7 pr-6 md:border-r md:pl-6 md:first:pl-0 md:first:[&>span]:left-0 lg:border-b-0 lg:last:border-r-0">
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-gold md:left-6" aria-hidden="true" />
                <p className="font-serif text-4xl text-gold">{s.n}</p>
                <h3 className="mt-3 font-sans text-[1.02rem] font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-[0.92rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9 — Quality */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-ivory lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <SectionHeading
              eyebrow="Quality & specifications"
              title="Understand the Material Before You Buy."
              tone="dark"
              intro="The properties industrial buyers should check when choosing reprocessed granules."
            />
            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded">
              <Image src={images.quality.src} alt={images.quality.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <p className="mt-5 rounded-sm border border-gold/30 bg-gold/10 p-4 text-[0.9rem] text-ivory/85">
              Values on this website are <strong className="text-ivory">indicative reference ranges</strong>, not batch test results. Ask for batch-specific details where your application requires them.
            </p>
          </div>
          <div className="reveal">
            <dl className="grid gap-px overflow-hidden rounded bg-ivory/10 sm:grid-cols-2">
              {buyerProperties.map((p) => (
                <div key={p.title} className="bg-navy-deep p-6">
                  <dt className="font-serif text-[1.35rem] text-ivory">{p.title}</dt>
                  <dd className="mt-2 text-[0.93rem] text-ivory/75">{p.text}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/quality" variant="gold" className="mt-8">
              Explore Material Specifications <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 10 — Custom requirements */}
      <section className="py-20">
        <div className="container-site">
          <div className="reveal relative isolate overflow-hidden rounded bg-navy px-6 py-14 sm:px-12 lg:px-16">
            <Image src={images.custom.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
            <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/90 to-navy/40" />
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">Custom requirements</p>
              <h2 className="mt-3 text-[2rem] text-ivory sm:text-[2.6rem]">Looking for a Specific Grade, Colour or MFI?</h2>
              <p className="mt-4 text-[1.05rem] text-ivory/80">
                Tell us your manufacturing requirements. Our team can discuss suitable material options, specifications and sample availability.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/request-quote" variant="gold" size="lg">
                  Discuss Your Requirement
                </ButtonLink>
                <ButtonLink href={whatsappLink("custom")} variant="whatsapp" size="lg">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp Us
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11 — Gallery */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" title="Granules, Packing and Dispatch." intro="A look at our material. More factory, godown and dispatch photographs are coming soon." />
            <ButtonLink href="/gallery" variant="outline" className="shrink-0">
              Open gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-4 md:auto-rows-[13rem] md:grid-cols-4">
            {galleryImages.slice(0, 8).map((g, i) => (
              <Link
                key={g.src}
                href="/gallery"
                className={`reveal group relative overflow-hidden rounded ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "md:col-span-2" : ""} ${i === 7 ? "hidden md:block" : ""}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-deep/80 to-transparent p-3 text-[0.85rem] font-semibold text-ivory opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12 — How buying works (trust section, no fabricated testimonials) */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="Working with us" title="A Straightforward Enquiry Process." intro="Clear steps from first enquiry to confirmed supply, with direct access to the owners." />
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {buyingSteps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="reveal relative rounded border border-line bg-white p-7">
                <span className="absolute top-6 right-6 font-serif text-3xl text-line">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="h-8 w-8 text-gold-deep" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-5 text-[1.3rem]">{title}</h3>
                <p className="mt-2 text-[0.94rem] text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-4 rounded bg-cream p-6 sm:grid-cols-3 sm:p-8">
            {[
              { icon: Factory, label: "Based in", value: "Sewree East, Mumbai" },
              { icon: Boxes, label: "Specialisation", value: "Reprocessed PP & HDPE" },
              { icon: Truck, label: "MOQ, packing & delivery", value: "Confirmed on enquiry" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4">
                <Icon className="h-7 w-7 shrink-0 text-navy" aria-hidden="true" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.8rem] font-bold tracking-wider text-gold-deep uppercase">{label}</p>
                  <p className="font-semibold text-navy">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 — FAQ preview */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions Buyers Often Ask." intro="Short, direct answers. See the full FAQ for more." />
            <ButtonLink href="/faq" variant="outline" className="mt-8">
              All FAQs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="divide-y divide-line rounded border border-line bg-white">
            {homeFaqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold-deep transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.97rem] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>

      {/* 14 — Contact & location */}
      <section id="contact" className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Contact & location" title="Visit, Call or Send Us Your Requirement." />
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <ContactDetails />
              <MapEmbed className="h-[340px]" />
            </div>
            <div className="rounded border border-line bg-white p-6 sm:p-8">
              <h3 className="text-2xl">Send an enquiry</h3>
              <p className="mt-1 mb-6 text-[0.95rem] text-muted">We usually respond by phone or WhatsApp.</p>
              <EnquiryForm kind="enquiry" products={productOptions} compact />
            </div>
          </div>
        </div>
      </section>

      {/* 15 — Final CTA */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20">
        <Image src={images.cta.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="container-site text-center">
          <h2 className="mx-auto max-w-3xl text-[2.2rem] text-ivory sm:text-[3rem]">Let&apos;s Discuss Your Plastic Material Requirements.</h2>
          <p className="mx-auto mt-4 max-w-xl text-ivory/80">Free samples, clear specifications and direct answers from the owners.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/request-sample" variant="gold" size="lg">
              Request Free Sample
            </ButtonLink>
            <ButtonLink href="/request-quote" variant="outline-light" size="lg">
              Get a Quote
            </ButtonLink>
            <ButtonLink href={telLink()} variant="outline-light" size="lg">
              <Phone className="h-4 w-4" aria-hidden="true" /> Call Excel Plastics
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
