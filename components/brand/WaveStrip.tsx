/**
 * Navy band with two gold waves, taken from the Excel Plastics business card.
 * Decorative only: it is hidden from assistive technology.
 */
export function WaveStrip({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 48"
      preserveAspectRatio="none"
      className={`block h-8 w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1200" height="48" fill="#14254F" />
      <path d="M0 30C200 6 380 46 600 26S1000 6 1200 30" fill="none" stroke="#C9A24A" strokeWidth="4" />
      <path d="M0 40C220 22 400 50 620 36S1000 20 1200 40" fill="none" stroke="#C9A24A" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}
