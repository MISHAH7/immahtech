import { Link } from "react-router-dom";

/** Two-line wordmark lockup, per brand spec: IMMAHTECH / DIGITAL SOLUTIONS. */
export default function Logo({ dark = false }) {
  const base = dark ? "text-white" : "text-navy";
  const sub = dark ? "text-white/60" : "text-navy/50";
  return (
    <Link to="/" className="flex flex-col leading-none group" aria-label="ImmahTech Digital Solutions, home">
      <span className={`font-display font-extrabold tracking-tight text-lg ${base}`}>
        IMMAH<span className="text-blue">TECH</span>
      </span>
      <span className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${sub}`}>
        Digital Solutions
      </span>
    </Link>
  );
}
