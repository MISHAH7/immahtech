import { NavLink } from "react-router-dom";
import Button from "../common/Button";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/contact", label: "Contact" },
];

export default function MobileMenu({ open, onClose }) {
  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-50 md:hidden transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <button
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]"
      />
      <nav
        aria-label="Mobile"
        className={`absolute right-0 top-0 h-full w-[78%] max-w-xs bg-white shadow-2xl transition-transform duration-200 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-navy/10">
          <span className="font-display font-bold text-navy">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-2 hover:bg-navy/5"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-navy" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <ul className="flex flex-col p-3">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium ${
                    isActive ? "text-blue bg-blue/[0.06]" : "text-navy/80 hover:bg-navy/[0.04]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="px-4 pt-2">
          <Button to="/request-service" className="w-full" onClick={onClose}>
            Get a Service
          </Button>
        </div>
      </nav>
    </div>
  );
}
