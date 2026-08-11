import Button from "../common/Button";
import { whatsappLink } from "../../data/business";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy">
      {/* Signature thread: a faint traveling line motif standing in for the
          many services ImmahTech routes people through — quiet, not a glow. */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-50 560 C 220 560, 260 260, 480 260 S 760 480, 980 480 S 1180 160, 1260 160"
          fill="none"
          stroke="url(#threadGrad)"
          strokeWidth="1.5"
        />
        <defs>
          <linearGradient id="threadGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
            <stop offset="45%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan ring-1 ring-inset ring-white/10">
          Professional · Convenient · Secure
        </span>

        <h1 className="font-display mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
          Your Trusted Digital Partner
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base text-white/65 sm:text-lg text-balance">
          Government service assistance, employment support, document
          solutions and digital skills — all in one place.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button to="/request-service" size="lg">
            Get a Service
          </Button>
          <Button
            as="a"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            variant="onDark"
            size="lg"
          >
            WhatsApp Us
          </Button>
        </div>
      </div>
    </section>
  );
}
