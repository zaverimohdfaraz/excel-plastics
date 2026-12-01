import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { company } from "@/data/company";
import { telLink, whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp + Call. Sits bottom-right, clear of forms and the mobile menu. */
export function FloatingActions() {
  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <a
        href={telLink()}
        className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-ivory shadow-lg ring-1 ring-ivory/20 transition hover:bg-navy-deep md:hidden"
        aria-label={`Call ${company.name} on ${company.primaryPhone}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex h-14 items-center gap-2 rounded-full bg-[#1f8f4e] px-4 text-white shadow-lg transition hover:bg-[#187a42] md:px-5"
        aria-label={`Chat with ${company.name} on WhatsApp`}
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden text-sm font-semibold md:inline">WhatsApp us</span>
      </a>
    </div>
  );
}
