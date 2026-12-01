import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "outline-light" | "ghost" | "whatsapp";
type Size = "md" | "lg" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-ivory hover:bg-navy-deep",
  gold: "bg-gold text-navy-deep hover:bg-[#d6b05a]",
  outline: "border border-navy text-navy hover:bg-navy hover:text-ivory",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy",
  ghost: "border border-line bg-white text-navy hover:border-navy",
  whatsapp: "bg-[#1f8f4e] text-white hover:bg-[#187a42]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-200 whitespace-nowrap ${variants[variant]} ${sizes[size]} ${extra}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

/** Internal links use next/link; tel:, mailto:, wa.me and maps links use <a>. */
export function ButtonLink({ href, children, variant = "primary", size = "md", className = "", external, ariaLabel }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  const isInternal = href.startsWith("/") && !external;
  if (isInternal) {
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  const newTab = href.startsWith("http");
  return (
    <a href={href} className={cls} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
