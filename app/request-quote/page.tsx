import Image from "next/image";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { WhatsAppIcon } from "@/components/ui/icons";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { productOptions } from "@/data/products";
import { pageMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Request a Quote — Reprocessed Plastic Granules",
  description: "Request a quotation for Excel Plastics' reprocessed PP and HDPE granules. Share product, quantity and application, and our team will respond with pricing and terms.",
  path: "/request-quote",
});

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quotation"
        title="Request a Quotation."
        intro="Share your product, quantity and application. Pricing, MOQ, packing and delivery are confirmed directly with you and are not published online."
        crumbs={[{ name: "Request a Quote", path: "/request-quote" }]}
        image={images.dispatch}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded border border-line bg-white p-6 sm:p-8">
            <Suspense fallback={<EnquiryForm kind="quote" products={productOptions} />}>
              <EnquiryForm kind="quote" products={productOptions} prefillFromUrl />
            </Suspense>
          </div>
          <aside className="space-y-6">
            <div className="rounded bg-navy p-7 text-ivory">
              <p className="font-serif text-2xl">Prefer to talk?</p>
              <p className="mt-2 text-ivory/80">Speak directly with {company.owner}.</p>
              <div className="mt-5 flex flex-col gap-2">
                <a href={telLink()} className="inline-flex h-11 items-center gap-2 rounded-sm bg-ivory px-4 font-semibold text-navy hover:bg-cream">
                  <Phone className="h-4 w-4" aria-hidden="true" /> {company.primaryPhone}
                </a>
                <a href={whatsappLink("quote")} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#1f8f4e] px-4 font-semibold text-white hover:bg-[#187a42]">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp a quote request
                </a>
              </div>
            </div>
            <div className="rounded border border-line bg-white p-6 text-[0.95rem]">
              <p className="font-bold text-navy">To get an accurate quote, include:</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Product and colour</li>
                <li>Required MFI and test condition, if known</li>
                <li>Monthly or one-time quantity</li>
                <li>Your application and machine type</li>
                <li>Delivery location</li>
              </ul>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded lg:block">
              <Image src="/images/products/pp-red.webp" alt="Red PP granules" fill sizes="30vw" className="object-cover" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
