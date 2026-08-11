import { Link } from "react-router-dom";
import Logo from "./Logo";
import { CATEGORIES } from "../../utils/categories";
import { BUSINESS, whatsappLink } from "../../data/business";

const COMPANY_LINKS = [
  { to: "/about", label: "About" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/contact", label: "Contact" },
  { to: "/request-service", label: "Request a Service" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
            <Logo dark />
            <p className="text-sm text-white/60 max-w-xs">
              Government service assistance, employment support, document
              solutions and digital skills training — in one place.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-3">Services</h3>
            <ul className="flex flex-col gap-2">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <li key={key}>
                  <Link to={cat.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-3">Company</h3>
            <ul className="flex flex-col gap-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-3">Contact</h3>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              <li>{BUSINESS.phoneDisplay}</li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} ImmahTech Digital Solutions. Not affiliated with KRA,
            eCitizen, HELB, KUCCPS, or any government agency.
          </p>
          <div className="flex gap-5 text-xs text-white/50">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
