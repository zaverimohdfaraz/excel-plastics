import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { company } from "@/data/company";
import { mailLink, telLink, whatsappLink } from "@/lib/whatsapp";

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded border border-line bg-cream ${className}`}>
      <iframe
        title={`Map showing ${company.name}, ${company.address.locality}`}
        src={company.maps.embed}
        className="h-full min-h-[320px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

export function ContactDetails({ tone = "light" }: { tone?: "light" | "dark" }) {
  const strong = tone === "dark" ? "text-ivory" : "text-navy";
  const soft = tone === "dark" ? "text-ivory/70" : "text-muted";
  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
        <div>
          <p className={`font-bold ${strong}`}>{company.name}</p>
          <address className={`not-italic ${soft}`}>
            {company.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.92rem] font-semibold">
            <a href={company.maps.directions} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-gold-deep hover:underline">
              <Navigation className="h-4 w-4" aria-hidden="true" /> Get directions
            </a>
            <a href={company.maps.link} target="_blank" rel="noopener noreferrer" className={`hover:underline ${strong}`}>
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
      <div className="flex gap-4">
        <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
        <ul className="space-y-1.5">
          {company.contacts.map((c) => (
            <li key={c.tel}>
              <a href={telLink(c.tel)} className={`font-semibold ${strong} hover:text-gold-deep`}>
                {c.phone}
              </a>{" "}
              <span className={soft}>
                · {c.name}
                {c.primary ? " (WhatsApp)" : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex gap-4">
        <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
        <a href={mailLink("Enquiry from website")} className={`font-semibold break-all ${strong} hover:text-gold-deep`}>
          {company.email}
        </a>
      </div>
      <div className="flex flex-wrap gap-3 pt-2">
        <a href={telLink()} className="inline-flex h-11 items-center gap-2 rounded-sm bg-navy px-5 font-semibold text-ivory hover:bg-navy-deep">
          <Phone className="h-4 w-4" aria-hidden="true" /> Call {company.owner.split(" ")[0]}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#1f8f4e] px-5 font-semibold text-white hover:bg-[#187a42]"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
