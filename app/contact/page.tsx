import { ContactDetails, MapEmbed } from "@/components/contact/LocationBlock";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/layout/PageHero";
import { company } from "@/data/company";
import { images } from "@/data/images";
import { productOptions } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Excel Plastics — Sewree East, Mumbai",
  description: `Call ${company.primaryPhone}, WhatsApp or email Excel Plastics, Fosberry Road, Kolsa Bunder, Sewree East, Mumbai. Send an enquiry for reprocessed PP and HDPE granules.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Excel Plastics."
        intro="Call, WhatsApp or email us, visit us in Sewree East, or send your requirement using the form below."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        image={images.cta}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="text-[2rem]">Contact details</h2>
            <div className="mt-6">
              <ContactDetails />
            </div>
          </div>
          <div className="rounded border border-line bg-white p-6 sm:p-8">
            <h2 className="text-[2rem]">Send an enquiry</h2>
            <p className="mt-1 mb-6 text-muted">Tell us what you need. We usually respond by phone or WhatsApp.</p>
            <EnquiryForm kind="enquiry" products={productOptions} />
          </div>
        </div>
      </section>
      <section aria-label="Map" className="pb-20">
        <div className="container-site">
          <MapEmbed className="h-[420px]" />
        </div>
      </section>
    </>
  );
}
