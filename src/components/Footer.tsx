import { PerpendicularMark } from "@/components/ui/PerpendicularMark";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_LINKS = [
  "Business Support",
  "Software Development",
  "Automation & AI",
  "Product Innovation",
];

export function Footer() {
  return (
    <footer className="relative border-t border-line px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <PerpendicularMark size={26} />
              <span className="font-display text-[15px] font-semibold tracking-[0.14em] text-ink">
                PERPENDICULAR
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-ink-muted">
              A creative technology lab building the future — through
              strategy, software, and intelligent systems.
            </p>
            <a
              href="https://instagram.com/pndr.studios"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <InstagramIcon size={16} />
              @pndr.studios
            </a>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Navigation
            </h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-[14px] text-ink-muted transition-colors hover:text-ink"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
              Get Started
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="#contact"
                  className="text-[14px] text-ink-muted transition-colors hover:text-ink"
                >
                  Book a Consultation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-line pt-8 text-center md:flex-row md:justify-between">
          <p className="text-[13px] text-ink-faint">
            © {new Date().getFullYear()} Perpendicular. Creative Tech Lab.
          </p>
          <p className="text-[13px] text-ink-faint">
            Engineers, creators, builders, thinkers.
          </p>
        </div>
      </div>
    </footer>
  );
}
