import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

/** Server-rendered grid used as the crawlable fallback before filters hydrate. */
export function StaticProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="mt-[4.5rem] grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}
