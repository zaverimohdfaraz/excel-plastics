"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryCategory, GalleryImage } from "@/types";

export function GalleryGrid({ items, categories }: { items: GalleryImage[]; categories: GalleryCategory[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
    if (open === null && dlg.open) dlg.close();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? shown[open] : null;
  const usedCategories = categories.filter((c) => items.some((i) => i.category === c));

  return (
    <>
      <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
        {(["All", ...usedCategories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`h-10 rounded-sm px-4 text-[0.88rem] font-semibold ${filter === c ? "bg-navy text-ivory" : "border border-line bg-white text-navy hover:border-navy/40"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {shown.map((img, i) => (
          <li key={img.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded bg-cream text-left"
              aria-label={`Open image: ${img.caption}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                // First row is above the fold (and the LCP after filtering): don't lazy-load it.
                loading={i < 3 ? "eager" : undefined}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-deep/85 to-transparent px-4 pt-8 pb-3 text-[0.9rem] font-semibold text-ivory">
                {img.caption}
                <span className="block text-[0.75rem] font-normal text-ivory/70">{img.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={current ? current.caption : "Image viewer"}
        className="m-auto max-h-[92vh] w-[min(64rem,94vw)] bg-transparent p-0 backdrop:bg-navy-deep/90"
      >
        {current ? (
          <figure className="relative">
            <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="94vw" className="mx-auto max-h-[80vh] w-auto rounded object-contain" />
            <figcaption className="mt-3 text-center text-ivory">
              {current.caption} <span className="text-ivory/60">· {open! + 1} / {shown.length}</span>
            </figcaption>
            <button type="button" onClick={close} className="absolute top-3 right-3 rounded-full bg-navy-deep/80 p-2 text-ivory hover:bg-navy" aria-label="Close image viewer">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {shown.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-navy-deep/80 p-2.5 text-ivory hover:bg-navy" aria-label="Previous image">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-navy-deep/80 p-2.5 text-ivory hover:bg-navy" aria-label="Next image">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
