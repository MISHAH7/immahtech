import { forwardRef } from "react";
import { Link } from "react-router-dom";

const VARIANTS = {
  primary:
    "bg-blue text-white shadow-[0_1px_2px_rgba(7,17,47,0.15)] hover:bg-navy-soft",
  secondary:
    "bg-transparent text-navy border border-navy/15 hover:border-navy/35 hover:bg-navy/[0.03]",
  ghost:
    "bg-transparent text-blue hover:bg-blue/[0.06]",
  whatsapp:
    "bg-green text-white hover:brightness-95",
  onDark:
    "bg-white text-navy hover:bg-paper",
};

const SIZES = {
  md: "text-sm px-5 py-2.5",
  lg: "text-base px-6 py-3.5",
};

/**
 * Renders a <button> by default, or an <a> when `href` is passed —
 * so a "Get a Service" link and a "Submit" action both read as the
 * right element to assistive tech, not just the right pixels.
 */
const Button = forwardRef(function Button(
  { as, href, to, variant = "primary", size = "md", icon, className = "", children, ...props },
  ref
) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold",
    "transition-all duration-150 ease-out active:scale-[0.98]",
    "disabled:opacity-50 disabled:pointer-events-none",
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(" ");

  const content = (
    <>
      {children}
      {icon ? <span className="shrink-0" aria-hidden="true">{icon}</span> : null}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  const Tag = as || (href ? "a" : "button");
  return (
    <Tag ref={ref} href={href} className={classes} {...props}>
      {content}
    </Tag>
  );
});

export default Button;
