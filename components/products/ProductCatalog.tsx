"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { categoryLabels } from "@/data/products";
import type { Product, ProductCategory } from "@/types";
import { ProductCard } from "./ProductCard";

type CategoryFilter = "all" | ProductCategory;

const CATEGORY_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "pp", label: categoryLabels.pp },
  { id: "hdpe", label: categoryLabels.hdpe },
  { id: "other", label: categoryLabels.other },
];

function isCategory(v: string | null): v is CategoryFilter {
  return v === "all" || v === "pp" || v === "hdpe" || v === "other";
}

interface Props {
  products: Product[];
  /** Full catalogue: search + colour filters, state mirrored to the URL. */
  full?: boolean;
}

export function ProductCatalog({ products, full = false }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initialCategory = full && isCategory(params.get("category")) ? (params.get("category") as CategoryFilter) : "all";
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [query, setQuery] = useState(full ? (params.get("q") ?? "") : "");
  const [colour, setColour] = useState(full ? (params.get("colour") ?? "") : "");

  // Keep in sync when the URL changes (e.g. header dropdown links).
  const urlCategory = params.get("category");
  const [lastUrlCategory, setLastUrlCategory] = useState(urlCategory);
  if (full && urlCategory !== lastUrlCategory) {
    setLastUrlCategory(urlCategory);
    setCategory(isCategory(urlCategory) ? urlCategory : "all");
  }

  const colours = useMemo(() => {
    const seen = new Map<string, string>();
    for (const p of products) seen.set(p.colourName.split(/[ /(]/)[0], p.swatch);
    return Array.from(seen.entries());
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (colour && !p.colourName.toLowerCase().startsWith(colour.toLowerCase())) return false;
      if (q) {
        const hay = `${p.name} ${p.colourName} ${p.polymer} ${p.applications.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, category, colour, query]);

  function syncUrl(next: { category?: CategoryFilter; q?: string; colour?: string }) {
    if (!full) return;
    const sp = new URLSearchParams();
    const c = next.category ?? category;
    const q = next.q ?? query;
    const col = next.colour ?? colour;
    if (c !== "all") sp.set("category", c);
    if (q.trim()) sp.set("q", q.trim());
    if (col) sp.set("colour", col);
    const qs = sp.toString();
    setLastUrlCategory(c === "all" ? null : c);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {CATEGORY_OPTIONS.map((opt) => {
            const active = category === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(opt.id);
                  syncUrl({ category: opt.id });
                }}
                className={`h-10 rounded-sm px-4 text-[0.88rem] font-semibold transition-colors ${
                  active ? "bg-navy text-ivory" : "border border-line bg-white text-navy hover:border-navy/40"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {full ? (
          <label className="relative block w-full lg:w-72">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                syncUrl({ q: e.target.value });
              }}
              placeholder="Search by name, colour or use"
              className="h-11 w-full rounded-sm border border-line bg-white pr-3 pl-9 text-[0.95rem] outline-none focus:border-navy"
            />
          </label>
        ) : null}
      </div>

      {full ? (
        <div role="group" aria-label="Filter by colour" className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold text-muted">Colour:</span>
          {colours.map(([name, swatch]) => {
            const active = colour === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  const next = active ? "" : name;
                  setColour(next);
                  syncUrl({ colour: next });
                }}
                className={`inline-flex h-9 items-center gap-2 rounded-sm border px-3 text-[0.82rem] font-semibold ${
                  active ? "border-navy bg-navy text-ivory" : "border-line bg-white text-navy hover:border-navy/40"
                }`}
              >
                <span className="h-3.5 w-3.5 rounded-full ring-1 ring-navy/20" style={{ background: swatch }} aria-hidden="true" />
                {name}
              </button>
            );
          })}
          {colour || query || category !== "all" ? (
            <button
              type="button"
              onClick={() => {
                setColour("");
                setQuery("");
                setCategory("all");
                syncUrl({ category: "all", q: "", colour: "" });
              }}
              className="inline-flex h-9 items-center gap-1 px-2 text-[0.82rem] font-semibold text-gold-deep"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
            </button>
          ) : null}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {visible.length} products shown
      </p>

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 3 && full} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded border border-dashed border-line bg-white p-10 text-center">
          <p className="font-semibold text-navy">No products match these filters.</p>
          <p className="mt-1 text-sm text-muted">Clear the filters or tell us your requirement. We may have suitable material available.</p>
        </div>
      )}
    </div>
  );
}
