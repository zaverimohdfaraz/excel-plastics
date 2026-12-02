"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { company } from "@/data/company";
import { mainNav } from "@/data/navigation";
import { mailLink, telLink, whatsappLink } from "@/lib/whatsapp";

function isActive(pathname: string, href: string) {
  const path = href.split("?")[0];
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setProductsOpen(false);
  }

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = drawerRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
      if (e.key === "Tab" && drawerRef.current) {
        const items = drawerRef.current.querySelectorAll<HTMLElement>("a,button");
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="hidden bg-navy-deep text-[0.82rem] text-ivory/80 lg:block">
        <div className="container-site flex h-9 items-center justify-between">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Sewree East, Mumbai · {company.experienceLabel} in reprocessed plastic granules
          </p>
          <div className="flex items-center gap-6">
            <a href={telLink()} className="flex items-center gap-1.5 hover:text-ivory">
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {company.primaryPhone}
            </a>
            <a href={mailLink()} className="flex items-center gap-1.5 hover:text-ivory">
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-line bg-white shadow-[inset_0_-3px_0_0_#c9a24a] transition-shadow ${
          scrolled ? "shadow-[0_4px_18px_-10px_rgba(11,23,51,0.3)]" : ""
        }`}
      >
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" aria-label={`${company.name} — home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) =>
                item.children ? (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setProductsOpen(true)}
                    onMouseLeave={() => setProductsOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className={`rounded-sm py-2 pr-1 pl-2.5 text-[0.9rem] font-semibold whitespace-nowrap transition-colors ${
                          isActive(pathname, item.href) ? "text-gold-deep" : "text-navy hover:text-gold-deep"
                        }`}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="rounded p-1 text-navy hover:text-gold-deep"
                        aria-expanded={productsOpen}
                        aria-controls="products-menu"
                        aria-label="Show product categories"
                        onClick={() => setProductsOpen((v) => !v)}
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                    </div>
                    <div
                      id="products-menu"
                      className={`absolute top-full left-0 w-80 pt-2 ${productsOpen ? "visible opacity-100" : "invisible opacity-0"} transition-opacity`}
                    >
                      <ul className="rounded border border-line bg-white p-2 shadow-[0_18px_40px_-20px_rgba(11,23,51,0.45)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} className="block rounded-sm px-3 py-2.5 hover:bg-cream focus-visible:bg-cream">
                              <span className="block text-[0.92rem] font-semibold text-navy">{child.label}</span>
                              {child.description ? <span className="block text-[0.8rem] text-muted">{child.description}</span> : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`rounded-sm px-2.5 py-2 text-[0.9rem] font-semibold whitespace-nowrap transition-colors ${
                        isActive(pathname, item.href) ? "text-gold-deep" : "text-navy hover:text-gold-deep"
                      }`}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Link href="/request-sample" className={buttonClass("primary", "md")}>
                Request Free Sample
              </Link>
            </span>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-navy xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 xl:hidden ${mobileOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-navy-deep/60 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          id="mobile-menu"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute top-0 right-0 flex h-full w-[min(22rem,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          inert={!mobileOpen}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
            <Logo />
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-navy"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block rounded-sm px-3 py-3 text-base font-semibold ${
                      isActive(pathname, item.href) ? "bg-cream text-gold-deep" : "text-navy"
                    }`}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="mb-2 ml-3 border-l border-line pl-3">
                      {item.children.slice(1).map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block px-2 py-2 text-[0.92rem] text-muted">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li>
                <Link href="/faq" className="block rounded-sm px-3 py-3 text-base font-semibold text-navy">
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
          <div className="space-y-2 border-t border-line p-5">
            <Link href="/request-sample" className={buttonClass("primary", "md", "w-full")}>
              Request Free Sample
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a href={telLink()} className={buttonClass("outline", "md", "w-full")}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "md", "w-full")}>
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
