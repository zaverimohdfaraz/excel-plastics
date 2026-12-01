import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", as = "h2", className = "" }: SectionHeadingProps) {
  const Tag = as;
  const center = align === "center" ? "mx-auto text-center items-center" : "";
  return (
    <div className={`flex max-w-3xl flex-col ${center} ${className}`}>
      {eyebrow ? <p className={`eyebrow ${tone === "dark" ? "!text-gold" : ""}`}>{eyebrow}</p> : null}
      <Tag className={`mt-3 text-[1.85rem] sm:text-[2.3rem] ${tone === "dark" ? "text-ivory" : ""}`}>{title}</Tag>
      {intro ? <div className={`mt-4 text-[1.06rem] leading-relaxed ${tone === "dark" ? "text-ivory/80" : "text-muted"}`}>{intro}</div> : null}
    </div>
  );
}
