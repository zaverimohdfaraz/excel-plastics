import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Handshake, Recycle, Users } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us — Family-Led, 25+ Years in Reprocessed Plastics",
  description:
    "Excel Plastics is a family-led business in Sewree, Mumbai, run by Junaid, Faisal and Faraz Zaveri, with over 25 years of experience in reprocessed PP and HDPE plastic granules.",
  path: "/about",
});

const values = [
  { icon: Users, title: "Family-led", text: "Owners who are directly involved, and decisions made by people who know the material." },
  { icon: Recycle, title: "Recycled-material focus", text: "We work with reprocessed PP and HDPE, so that is where our experience runs deep." },
  { icon: Eye, title: "Clear about specifications", text: "Indicative values are labelled as indicative, and actual details are confirmed before you buy." },
  { icon: Handshake, title: "Buyer-first approach", text: "We start with your product, machine and quality needs, then recommend material." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Family Business Built on 25+ Years in Plastics."
        intro="Excel Plastics supplies reprocessed PP and HDPE plastic granules from Sewree, Mumbai, to manufacturers who value dependable material and straight answers."
        crumbs={[{ name: "About Us", path: "/about" }]}
        image={images.about}
      />

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="prose-site text-[1.05rem]">
            <p className="eyebrow">Who we are</p>
            <h2 className="!mt-3 text-[2.4rem]">Experience You Can Talk To Directly.</h2>
            <p>
              {company.name} is a family-led plastic materials business based at Fosberry Road, Sewree East, Mumbai. With over {company.experienceYears} years in the plastics trade, we have built our work around one specialisation: <strong>reprocessed (recycled) PP and HDPE plastic granules</strong> for manufacturers.
            </p>
            <p>
              The business is led by <strong>{company.owner}</strong>, together with <strong>Faisal Zaveri</strong> and <strong>Faraz Zaveri</strong>. Buyers speak directly with the family, whether they are asking about a colour, comparing MFI ranges or arranging a sample.
            </p>
            <p>
              We reprocess everyday plastic items such as old chairs, shampoo bottles, crates and caps into granules that injection moulders, blow moulders and extruders can use again. Careful sorting and an honest view of what each material can and cannot do are central to how we work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded">
              <Image src="/images/sections/closeup-natural.webp" alt="Natural white PP granules close-up" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded">
              <Image src="/images/products/pp-green.webp" alt="Green PP granules" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded">
              <Image src="/images/products/pp-black.webp" alt="Black PP granules" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-ivory lg:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="The family" title="The People Behind Excel Plastics." tone="dark" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {company.contacts.map((c) => (
              <li key={c.tel} className="rounded border border-ivory/15 bg-navy-deep/40 p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold font-serif text-xl text-navy-deep" aria-hidden="true">
                  {c.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <h3 className="mt-5 text-[1.6rem] text-ivory">{c.name}</h3>
                <p className="text-[0.9rem] text-gold">{c.primary ? "Business owner" : "Excel Plastics"}</p>
                <a href={`tel:${c.tel}`} className="mt-4 inline-block font-semibold text-ivory/85 hover:text-gold">
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="How we work" title="What Buyers Can Expect." />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="reveal rounded border border-line bg-white p-7">
                <Icon className="h-8 w-8 text-gold-deep" aria-hidden="true" strokeWidth={1.5} />
                <h3 className="mt-5 text-[1.35rem]">{title}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Product range" title="Our Reprocessed Materials." intro="Natural, milky white, red, green and black PP, reprocessed HDPE, and other reprocessed materials." />
            <ButtonLink href="/products" variant="outline" className="shrink-0">
              View catalogue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {products.slice(0, 10).map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="group block overflow-hidden rounded border border-line bg-white">
                  <span className="relative block aspect-square">
                    <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover transition group-hover:scale-105" />
                  </span>
                  <span className="block p-3 text-[0.9rem] font-semibold text-navy">{p.shortName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20">
        <div className="container-site flex flex-col items-start justify-between gap-6 rounded bg-navy p-10 sm:p-14 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-[2rem] text-ivory">Free samples and quick answers.</h2>
            <p className="mt-2 text-ivory/80">Tell us your application and we will suggest suitable material.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/request-sample" variant="gold" size="lg">
              Request Free Sample
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
