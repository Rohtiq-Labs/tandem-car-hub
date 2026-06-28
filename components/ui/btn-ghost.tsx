import type { ReactNode } from "react";

type BtnGhostProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

const ArrowIcon = () => (
  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
    <path
      d="M0 5H16M16 5L12 1M16 5L12 9"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

export const BtnGhost = ({
  href,
  children,
  className = "",
  external = false,
}: BtnGhostProps) => (
  <a
    href={href}
    className={`group inline-flex items-center gap-2 font-ui text-[11px] font-medium uppercase tracking-[0.15em] text-white transition-colors ${className}`}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}
    <span className="transition-transform group-hover:translate-x-1">
      <ArrowIcon />
    </span>
  </a>
);
