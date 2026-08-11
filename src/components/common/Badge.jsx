const TONES = {
  navy: "bg-navy/[0.06] text-navy",
  blue: "bg-blue/[0.1] text-blue",
  cyan: "bg-cyan/[0.15] text-[#0e7490]",
  green: "bg-green/[0.12] text-[#15803d]",
  orange: "bg-orange/[0.12] text-[#c2410c]",
  purple: "bg-purple/[0.12] text-[#7e22ce]",
};

/** Small pill label — used for service categories and status tags. */
export default function Badge({ tone = "navy", children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${TONES[tone] || TONES.navy} ${className}`}
    >
      {children}
    </span>
  );
}
