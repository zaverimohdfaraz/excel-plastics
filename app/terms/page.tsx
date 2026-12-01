import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Terms for using the Excel Plastics website, including indicative specifications, batch variation, samples, quotations and commercial terms.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-site max-w-3xl">
        <Breadcrumbs items={[{ name: "Terms & Conditions", path: "/terms" }]} />
        <article className="prose-site mt-8 text-[1.02rem]">
          <h1 className="text-[2.6rem]">Terms &amp; Conditions</h1>
          <p className="text-muted">These terms apply to your use of the {company.name} website.</p>

          <h2>Website information</h2>
          <p>
            The content on this website is general information about {company.name} and our reprocessed plastic materials. We aim to keep it accurate, but it does not form an offer or contract.
          </p>

          <h2>Indicative technical specifications</h2>
          <p>
            MFI, density and other values shown are <strong>indicative reference ranges</strong>, not guaranteed or certified results. Actual specifications and test conditions must be confirmed with {company.name} before ordering.
          </p>

          <h2>Batch variation</h2>
          <p>Reprocessed materials come from varying feedstock. Colour, MFI and other properties can vary between batches and lots.</p>

          <h2>Product suitability</h2>
          <p>
            You are responsible for confirming that a material suits your product, process and any regulatory requirements, ideally by trialling a sample. Reprocessed materials are not offered for food-contact, potable-water, pharmaceutical or other regulated uses unless specifically confirmed in writing.
          </p>

          <h2>Samples</h2>
          <p>Free samples are subject to material availability and confirmation. A sample request does not guarantee dispatch.</p>

          <h2>Quotations, MOQ and packing</h2>
          <p>
            Prices are not published on the website. Quotations, minimum order quantities, packing and delivery are confirmed directly and apply only once agreed in writing or by confirmed order.
          </p>

          <h2>Commercial terms</h2>
          <p>Payment, delivery, acceptance and any other commercial terms are agreed separately for each order.</p>

          <h2>Website use</h2>
          <p>Do not misuse the website or its forms, attempt unauthorised access, or submit unlawful, false or automated content.</p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: {company.email} or {company.primaryPhone}.
          </p>
        </article>
      </div>
    </section>
  );
}
