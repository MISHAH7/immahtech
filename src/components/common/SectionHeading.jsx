/**
 * Standard section heading: small eyebrow label, a display-face title,
 * and an optional one-line description. Centered by default (matches
 * the homepage sections in the brief); pass align="left" for denser pages.
 */
export default function SectionHeading({ eyebrow, title, description, align = "center", className = "" }) {
  const alignment = align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignment} gap-3 ${className}`}>
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-blue">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight text-balance">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-navy/60 text-balance">{description}</p>
      ) : null}
    </div>
  );
}
