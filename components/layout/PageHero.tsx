import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  crumbs: Crumb[];
  image: { src: string; alt: string };
  children?: ReactNode;
}

/** Image-led header for inner pages: navy overlay, breadcrumb, H1 and intro. */
export function PageHero({ eyebrow, title, intro, crumbs, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="-z-10 object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <Breadcrumbs items={crumbs} tone="dark" />
        <p className="eyebrow mt-8 text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl animate-rise text-[2.4rem] text-ivory sm:text-[3.2rem]">{title}</h1>
        <div className="mt-5 max-w-2xl text-[1.08rem] text-ivory/80">{intro}</div>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
