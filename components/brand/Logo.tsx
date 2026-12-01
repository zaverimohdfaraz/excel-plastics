/**
 * Temporary Excel Plastics identity. Replace this single file (or swap in an
 * <Image> of the official logo) when the final logo is supplied.
 */
interface LogoProps {
  variant?: "full" | "mark";
  tone?: "light" | "dark";
  className?: string;
}

export function LogoMark({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const ring = tone === "light" ? "#14254F" : "#F6F0E3";
  const letters = tone === "light" ? "#14254F" : "#FBF8F1";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      {/* Circular, recycling-inspired ring made of two arrowed arcs */}
      <path d="M32 5a27 27 0 0 1 25.6 18.5" fill="none" stroke="#C9A24A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M53.2 20.4l4.6 3.4 1.6-5.6" fill="none" stroke="#C9A24A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 59A27 27 0 0 1 6.4 40.5" fill="none" stroke="#C9A24A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M10.8 43.6l-4.6-3.4-1.6 5.6" fill="none" stroke="#C9A24A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M57.6 32A25.6 25.6 0 0 1 36 57.3M6.4 32A25.6 25.6 0 0 1 28 6.7" fill="none" stroke={ring} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      {/* EP monogram */}
      <text x="32" y="40.5" textAnchor="middle" fontFamily="'Source Serif 4 Variable', Georgia, serif" fontSize="24" fontWeight="600" fill={letters} letterSpacing="-0.5">
        EP
      </text>
    </svg>
  );
}

export function Logo({ variant = "full", tone = "light", className }: LogoProps) {
  if (variant === "mark") return <LogoMark tone={tone} className={className} />;
  const name = tone === "light" ? "text-navy" : "text-ivory";
  const sub = tone === "light" ? "text-gold-deep" : "text-gold";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.25rem] font-semibold tracking-tight sm:text-[1.4rem] ${name}`}>Excel Plastics</span>
        <span className={`mt-1 text-[0.6rem] font-semibold tracking-[0.18em] uppercase ${sub}`}>Reprocessed PP &amp; HDPE</span>
      </span>
    </span>
  );
}
