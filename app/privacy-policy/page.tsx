import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Excel Plastics collects and uses information submitted through website enquiry, sample and quotation forms.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <section className="py-14 lg:py-20">
      <div className="container-site max-w-3xl">
        <Breadcrumbs items={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
        <article className="prose-site mt-8 text-[1.02rem]">
          <h1 className="text-[2.6rem]">Privacy Policy</h1>
          <p className="text-muted">This policy explains how {company.name} handles information you share through this website.</p>

          <h2>Who we are</h2>
          <p>
            {company.name}, {company.address.oneLine}. Contact: {company.email}, {company.primaryPhone}.
          </p>

          <h2>What we collect</h2>
          <p>When you submit an enquiry, free sample request or quotation request, we collect the details you enter. These may include:</p>
          <ul>
            <li>Name, company name, phone number and email address</li>
            <li>Product of interest, polymer, colour, MFI, application, quantity and location</li>
            <li>Any message or additional requirements you write</li>
          </ul>
          <p>We do not ask for payment details, identity documents or other sensitive personal information through this website.</p>

          <h2>How it is handled</h2>
          <ul>
            <li>Form submissions are sent by email to {company.name}. The website does not store them in a customer database.</li>
            <li>If you provide an email address, we send you an automatic acknowledgement.</li>
            <li>We use your details only to respond to your enquiry and discuss your requirement by phone, WhatsApp or email.</li>
            <li>We do not sell or rent your information.</li>
          </ul>

          <h2>Security and anti-spam</h2>
          <p>
            Forms are protected by server-side validation and spam checks, and may use rate limiting and Cloudflare Turnstile bot protection. These services may process technical data such as your IP address solely to prevent abuse. Server logs avoid recording form contents.
          </p>

          <h2>Third-party services</h2>
          <ul>
            <li>The website is hosted on Vercel.</li>
            <li>Maps are provided by an embedded Google Map, which is subject to Google&apos;s privacy policy.</li>
            <li>WhatsApp links open WhatsApp, which is subject to WhatsApp&apos;s privacy policy.</li>
          </ul>
          <p>The website does not currently use analytics or advertising cookies. If this changes, this policy will be updated and consent requested where required.</p>

          <h2>Your choices</h2>
          <p>
            You can ask us to delete enquiry emails that contain your details by writing to {company.email}. We keep enquiry emails only as long as needed to handle your enquiry and any resulting business.
          </p>

          <h2>Changes</h2>
          <p>We may update this policy from time to time. The current version is always available on this page.</p>
        </article>
      </div>
    </section>
  );
}
