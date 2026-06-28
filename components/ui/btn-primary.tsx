import type { ReactNode } from "react";

type BtnPrimaryProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
};

export const BtnPrimary = ({
  href,
  children,
  className = "",
  external = false,
}: BtnPrimaryProps) => (
  <a
    href={href}
    className={`inline-flex items-center gap-2.5 bg-red px-9 py-4 font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-pure transition-all hover:-translate-y-px hover:bg-[#e8001a] ${className}`}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}
  </a>
);
