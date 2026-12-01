import Image from "next/image";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { productOptions } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a Free Sample — Reprocessed PP & HDPE Granules",
  description: "Request a free sample of Excel Plastics' reprocessed PP or HDPE granules to trial on your own machine, subject to availability and confirmation.",
  path: "/request-sample",
});

export default function RequestSamplePage() {
  return (
    <>
      <PageHero
        eyebrow="Free samples"
        title="Request a Free Sample."
        intro="Trial our material on your own machine before you order. Tell us the product and application, and our team will confirm the next steps."
        crumbs={[{ name: "Request Free Sample", path: "/request-sample" }]}
        image={images.heroSecondary}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded border border-line bg-white p-6 sm:p-8">
            <Suspense fallback={<EnquiryForm kind="sample" products={productOptions} />}>
              <EnquiryForm kind="sample" products={productOptions} prefillFromUrl />
            </Suspense>
          </div>
          <aside className="space-y-6">
            <div className="rounded border border-gold/40 bg-gold/10 p-6 text-[0.95rem]">
              <p className="font-bold text-navy">Please note</p>
              <p className="mt-2">
                Free samples are available subject to material availability and confirmation by {company.name}. Sample size, dispatch and delivery arrangements will be discussed with our team.
              </p>
            </div>
            <div className="rounded border border-line bg-white p-6">
              <p className="font-bold text-navy">What happens next</p>
              <ul className="mt-3 space-y-3 text-[0.95rem]">
                {["We review your product and application.", "We call or WhatsApp you to confirm details.", "Sample size and dispatch are agreed with you.", "You trial it, and we discuss your regular requirement."].map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded lg:block">
              <Image src="/images/sections/closeup-milky.webp" alt="Milky white PP granules" fill sizes="30vw" className="object-cover" />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
