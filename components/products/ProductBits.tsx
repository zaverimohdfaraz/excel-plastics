import { polymerLabels } from "@/data/products";
import type { Polymer, Product } from "@/types";

export function Swatch({ color, label, size = "md" }: { color: string; label: string; size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-3 w-3" : "h-4 w-4";
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`${dim} shrink-0 rounded-full ring-1 ring-navy/25`} style={{ background: color }} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function PolymerBadge({ polymer }: { polymer: Polymer }) {
  const styles =
    polymer === "PP"
      ? "border-navy text-navy"
      : polymer === "HDPE"
        ? "border-gold-deep text-gold-deep"
        : "border-line text-muted";
  return (
    <span className={`inline-flex items-center border px-2 py-0.5 text-[0.72rem] font-semibold tracking-[0.1em] uppercase ${styles}`}>
      {polymerLabels[polymer]}
    </span>
  );
}

export function RecycledBadge() {
  return (
    <span className="inline-flex items-center border border-[#3f6b42] px-2 py-0.5 text-[0.72rem] font-semibold tracking-[0.1em] text-[#3f6b42] uppercase">
      Reprocessed
    </span>
  );
}

export function mfiText(p: Product): string {
  return p.mfi ? `${p.mfi.value} ${p.mfi.unit}` : "To be confirmed";
}

export function densityText(p: Product): string {
  return p.density ? `${p.density.value} ${p.density.unit}` : "To be confirmed";
}
