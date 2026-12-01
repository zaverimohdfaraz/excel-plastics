import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/data/products";

const slugs = new Set(products.map((p) => p.slug));

/** Returns a real 404 status for unknown product URLs (instead of a streamed 200 + noindex). */
export function proxy(req: NextRequest) {
  const slug = req.nextUrl.pathname.split("/")[2] ?? "";
  if (!slugs.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/products/:slug",
};
