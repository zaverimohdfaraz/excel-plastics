import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { galleryImages } from "@/data/gallery";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";
import type { GalleryCategory } from "@/types";

export const metadata = pageMetadata({
  title: "Gallery — Reprocessed PP & HDPE Granules",
  description: "Photographs of Excel Plastics' reprocessed plastic granules in natural, milky white, red, green, black, blue and grey.",
  path: "/gallery",
});

const categories: GalleryCategory[] = ["Product Granules", "Raw Materials", "Manufacturing", "Godown", "Packing", "Dispatch"];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Closer Look at Our Material."
        intro="Reprocessed granules in every colour we supply. Photographs of our godown, packing and dispatch are being added."
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
        image={images.dispatch}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <GalleryGrid items={galleryImages} categories={categories} />
          <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded bg-cream p-8 sm:flex-row sm:items-center">
            <p className="text-[1.05rem] font-semibold text-navy">Want to see the material in person? Request a free sample.</p>
            <ButtonLink href="/request-sample" variant="primary">
              Request Free Sample
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
