import Image from "next/image";
import { WaveStrip } from "../brand/WaveStrip";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types";
import { densityText, mfiText, PolymerBadge, Swatch } from "./ProductBits";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const p = product;
  return (
    <article className="group flex flex-col border border-line bg-white transition-colors hover:border-navy/40">
      <Link href={`/products/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-cream" tabIndex={-1} aria-hidden="true">
        <Image
          src={p.image}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 380px, (min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
      </Link>
      <WaveStrip />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <PolymerBadge polymer={p.polymer} />
          <span className="text-[0.82rem] text-muted">
            <Swatch color={p.swatch} label={p.colourName.split(" /")[0].split(" (")[0]} size="sm" />
          </span>
        </div>
        <h3 className="mt-3 text-[1.35rem]">
          <Link href={`/products/${p.slug}`} className="hover:text-gold-deep">
            {p.name}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
        <dl className="mt-5 grid grid-cols-2 border-t border-line pt-4 text-[0.88rem]">
          <div>
            <dt className="text-muted">MFI (indicative)</dt>
            <dd className="font-semibold text-navy">{mfiText(p)}</dd>
          </div>
          <div>
            <dt className="text-muted">Density</dt>
            <dd className="font-semibold text-navy">{densityText(p)}</dd>
          </div>
        </dl>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-navy hover:text-gold-deep">
            View details <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={`/request-quote?product=${p.slug}`}
            className="inline-flex h-10 items-center rounded-sm bg-navy px-4 text-[0.88rem] font-semibold text-ivory hover:bg-navy-deep"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
