import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WaveStrip } from "@/components/brand/WaveStrip";
import { WhatsAppIcon } from "@/components/ui/icons";
import { applications } from "@/data/applications";
import { activeSocialLinks, company } from "@/data/company";
import { footerActionLinks, footerCompanyLinks } from "@/data/navigation";
import { products } from "@/data/products";
import { mailLink, telLink, whatsappLink } from "@/lib/whatsapp";

const socialLabels = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", youtube: "YouTube" } as const;

export function Footer() {
  const socials = activeSocialLinks();
  return (
    <footer className="bg-navy-deep text-ivory/75">
      <WaveStrip />
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="dark" />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">{company.shortDescription}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#1f8f4e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#187a42]"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
            <Link href="/request-sample" className="inline-flex items-center rounded-sm border border-ivory/30 px-4 py-2 text-sm font-semibold text-ivory hover:bg-ivory hover:text-navy">
              Free Sample
            </Link>
          </div>
          {socials.length > 0 ? (
            <ul className="mt-6 flex gap-4 text-sm">
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                    {socialLabels[s.key]}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] text-gold uppercase">Products</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-ivory">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] text-gold uppercase">Company</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {footerCompanyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-sans text-sm font-bold tracking-[0.14em] text-gold uppercase">Applications</h2>
          <ul className="mt-4 space-y-2.5 text-[0.93rem]">
            {applications.slice(0, 5).map((a) => (
              <li key={a.slug}>
                <Link href={`/applications#${a.slug}`} className="hover:text-ivory">
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] text-gold uppercase">Contact</h2>
          <address className="mt-4 space-y-4 text-[0.93rem] not-italic">
            <a href={company.maps.link} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ivory">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {company.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </span>
            </a>
            <ul className="space-y-2">
              {company.contacts.map((c) => (
                <li key={c.tel}>
                  <a href={telLink(c.tel)} className="flex gap-3 hover:text-ivory">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      {c.phone} <span className="text-ivory/50">· {c.name}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={mailLink()} className="flex gap-3 break-all hover:text-ivory">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              {company.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-3 py-6 text-[0.85rem] md:flex-row md:items-center md:justify-between">
          <p>© {company.name}, Mumbai. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerActionLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
