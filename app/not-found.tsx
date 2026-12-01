import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/data/products";

export default function NotFound() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">404 · Page not found</p>
          <h1 className="mt-3 text-[2.6rem] sm:text-[3.2rem]">This page has moved or doesn&apos;t exist.</h1>
          <p className="mt-4 text-[1.05rem] text-muted">Try our product catalogue, or get in touch and we will help you find the right material.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products" variant="primary" size="lg">
              View products
            </ButtonLink>
            <ButtonLink href="/" variant="outline" size="lg">
              Back to home
            </ButtonLink>
          </div>
        </div>
        <ul className="grid grid-cols-3 gap-3">
          {products.slice(0, 6).map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="relative block aspect-square overflow-hidden rounded">
                <Image src={p.image} alt={p.name} fill sizes="160px" className="object-cover" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
