import { BtnPrimary } from "@/components/ui/btn-primary";
import { SITE_CONFIG } from "@/data/site-config";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Now", href: "#book" },
];

const SERVICE_LINKS = [
  "Ceramic Coating",
  "Paint Protection Film",
  "Window Tint",
  "Vinyl Wrapping",
  "Premium Detailing",
  "Dash Cam Install",
  "Headlight Restoration",
  "Custom Car Mats",
  "Seat Covers",
];

const SocialIcon = ({ type }: { type: "instagram" | "tiktok" | "linktree" }) => {
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (type === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
};

const SOCIAL_LINKS = [
  { label: "Instagram", href: SITE_CONFIG.social.instagram, icon: "instagram" as const },
  { label: "TikTok", href: SITE_CONFIG.social.tiktok, icon: "tiktok" as const },
  { label: "Linktree", href: SITE_CONFIG.social.linktree, icon: "linktree" as const },
];

export const FooterSection = () => (
  <footer className="relative overflow-hidden bg-black">
    <div
      className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[35%] select-none font-head text-[clamp(100px,22vw,280px)] leading-none font-black uppercase tracking-tight whitespace-nowrap text-stroke-white-04"
      aria-hidden="true"
    >
      TANDEM
    </div>

    <div className="relative mx-auto max-w-[1400px] px-6 pt-20 pb-8 md:px-10 lg:px-20">
      <div className="mb-16 flex flex-col gap-10 border-b border-white/[0.08] pb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <div className="max-w-xl">
          <a href="#" className="group inline-block">
            <span className="font-head text-[clamp(36px,6vw,64px)] leading-[0.9] font-black uppercase tracking-tight">
              Tandem <span className="text-red">Car</span> Hub
            </span>
          </a>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/80">
            Winnipeg&apos;s premier automotive customization studio. Ceramic coating, PPF,
            tint, wraps, and detailing — built for people who care about every detail.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-center">
          <BtnPrimary href={SITE_CONFIG.phoneHref} className="justify-center px-8 py-4">
            Book Appointment
          </BtnPrimary>
          <a
            href={SITE_CONFIG.phoneHref}
            className="font-head text-2xl font-bold tracking-wide text-white transition-colors hover:text-red"
          >
            {SITE_CONFIG.phone}
          </a>
        </div>
      </div>

      <div className="mb-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
        <div>
          <p className="mb-6 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-red">
            Navigate
          </p>
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-2 font-head text-lg font-semibold uppercase tracking-wide text-white transition-colors hover:text-red"
                >
                  <span className="h-px w-0 bg-red transition-all duration-300 group-hover:w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-6 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-red">
            Services
          </p>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {SERVICE_LINKS.map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <p className="mb-6 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-red">
            Visit Us
          </p>
          <address className="mb-8 text-sm leading-relaxed text-white/80 not-italic">
            {SITE_CONFIG.address.street}
            <br />
            {SITE_CONFIG.address.unit}
            <br />
            {SITE_CONFIG.address.city}
          </address>

          <p className="mb-4 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-red">
            Follow
          </p>
          <div className="flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="group flex items-center gap-2.5 border border-white/10 bg-white/[0.03] px-4 py-2.5 transition-all hover:border-red hover:bg-red/10"
              >
                <span className="text-white transition-colors group-hover:text-red">
                  <SocialIcon type={social.icon} />
                </span>
                <span className="font-ui text-[11px] font-medium uppercase tracking-widest text-white">
                  {social.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 md:flex-row md:items-center">
        <p className="text-xs text-white/60">
          © {new Date().getFullYear()} Tandem Car Hub. All rights reserved.
        </p>
        <a
          href="#"
          className="group flex items-center gap-2 font-ui text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
        >
          Back to top
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className="transition-transform group-hover:-translate-y-0.5"
            aria-hidden="true"
          >
            <path
              d="M6 10V2M6 2L2 6M6 2L10 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </div>
    </div>
  </footer>
);
