import Image from "next/image";
import { Cog, Droplets, Filter, Flame, PackageCheck, Recycle, ScanSearch, Scissors, Truck, Wind } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Process — How Plastic Scrap Becomes Reprocessed Granules",
  description:
    "From sourcing and sorting to crushing, washing, drying, extrusion, filtration and pelletising: how rigid PP and HDPE scrap is reprocessed into plastic granules.",
  path: "/recycling-process",
});

const stages = [
  {
    icon: Recycle,
    stage: "Material sourcing",
    title: "Collecting suitable plastic scrap",
    text: "Rigid post-consumer and post-industrial PP and HDPE is collected, including old plastic chairs, shampoo bottles, crates, and caps and tops. Choosing the right feedstock is the first step towards consistent granules.",
    image: "/images/products/plastic-reprocess-material.webp",
  },
  {
    icon: ScanSearch,
    stage: "Sorting & segregation",
    title: "Separating by polymer and colour",
    text: "Material is sorted by polymer (PP or HDPE) and by colour. Metal, labels, paper and other contaminants are removed. Good sorting has the biggest effect on colour consistency and processing behaviour.",
    image: "/images/sections/closeup-red.webp",
  },
  {
    icon: Scissors,
    stage: "Size reduction",
    title: "Crushing into flakes",
    text: "In a typical line, sorted items go through an industrial crusher or granulator, which cuts bulky parts into small, uniform flakes that are easier to wash and melt.",
    image: "/images/sections/closeup-grey.webp",
  },
  {
    icon: Droplets,
    stage: "Washing",
    title: "Washing and separating",
    text: "Flakes are washed to remove dirt and residues. In float-sink tanks, PP and HDPE float on water while heavier plastics and contaminants sink, which helps separate polymers.",
    image: "/images/sections/closeup-milky.webp",
  },
  {
    icon: Wind,
    stage: "Dewatering & drying",
    title: "Removing moisture",
    text: "A centrifugal dewatering machine spins out most of the water, and a hot-air dryer reduces moisture further. Dry flakes give smoother extrusion and fewer bubbles and surface defects.",
    image: "/images/sections/closeup-natural.webp",
  },
  {
    icon: Flame,
    stage: "Extrusion",
    title: "Melting and homogenising",
    text: "Clean, dry flakes are fed into a recycling extruder, typically single-screw, where they are melted and mixed into a uniform melt. Venting removes trapped gases and volatiles.",
    image: "/images/sections/closeup-black.webp",
  },
  {
    icon: Filter,
    stage: "Melt filtration",
    title: "Screening out impurities",
    text: "The melt passes through filter screens, often in a hydraulic screen changer, which catch fine impurities and unmelted particles before the granules are formed.",
    image: "/images/sections/closeup-blue.webp",
  },
  {
    icon: Cog,
    stage: "Pelletising",
    title: "Forming uniform granules",
    text: "Filtered melt is formed into granules: as strands that are water-cooled and cut by a strand pelletiser, or cut at the die face in a water-ring pelletiser. The result is the familiar cylindrical granule.",
    image: "/images/sections/closeup-green.webp",
  },
  {
    icon: PackageCheck,
    stage: "Inspection & packing",
    title: "Checking and bagging",
    text: "Granules are checked for appearance, colour and consistency, then packed. Packing format is confirmed with each buyer; 25 kg bags are a common option.",
    image: "/images/products/pp-milky-white.webp",
  },
  {
    icon: Truck,
    stage: "Dispatch",
    title: "Delivering to manufacturers",
    text: "Packed material is dispatched to the buyer as agreed. Delivery arrangements are confirmed on enquiry.",
    image: "/images/products/pp-black.webp",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="From Plastic Scrap to Reprocessed Granules."
        intro="How rigid PP and HDPE scrap is turned into granules that manufacturers can mould and extrude again, explained stage by stage."
        crumbs={[{ name: "Our Process", path: "/recycling-process" }]}
        image={images.process}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site max-w-4xl">
          <p className="text-[1.08rem]">
            Mechanical recycling keeps the polymer itself intact. Used plastic is cleaned, melted and re-formed into granules, which can then replace or blend with virgin material in many products. The stages below describe a <strong>typical rigid PP/HDPE reprocessing line</strong>. Equipment and steps vary between facilities, so ask us about the specific material you are buying.
          </p>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container-site">
          <ol className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-[1.65rem] before:w-px before:bg-line md:before:left-[2.15rem]">
            {stages.map(({ icon: Icon, stage, title, text, image }, i) => (
              <li key={stage} className="reveal relative grid gap-5 pl-16 md:grid-cols-[1fr_16rem] md:pl-24">
                <span className="absolute top-2 left-0 flex h-[3.3rem] w-[3.3rem] items-center justify-center rounded-full border border-line bg-ivory md:h-[4.3rem] md:w-[4.3rem]">
                  <Icon className="h-6 w-6 text-gold-deep md:h-7 md:w-7" aria-hidden="true" strokeWidth={1.5} />
                </span>
                <div className="rounded border border-line bg-white p-6 sm:p-7">
                  <p className="text-[0.8rem] font-bold tracking-[0.14em] text-gold-deep uppercase">
                    Stage {String(i + 1).padStart(2, "0")} · {stage}
                  </p>
                  <h2 className="mt-2 text-[1.7rem]">{title}</h2>
                  <p className="mt-3 text-[0.99rem] text-muted">{text}</p>
                </div>
                <div className="relative hidden aspect-[4/3] overflow-hidden rounded md:block">
                  <Image src={image} alt="" fill sizes="256px" className="object-cover" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy py-20 text-ivory">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Why it matters"
            title="Process Quality Shows Up in Your Moulding."
            tone="dark"
            intro="Careful sorting, washing, drying and filtration help give more consistent colour, steadier melt flow and fewer surface defects in your finished products."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/quality" variant="gold" size="lg">
              Material specifications
            </ButtonLink>
            <ButtonLink href="/request-sample" variant="outline-light" size="lg">
              Request Free Sample
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
