"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site-config";

const NavLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="11" stroke="#c8102e" strokeWidth="1" />
    <path d="M6 16 L12 8 L18 16" stroke="white" strokeWidth="1.5" fill="none" />
  </svg>
);

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-[1000] flex h-[72px] items-center justify-between px-6 transition-all duration-400 md:px-12 lg:px-12 ${
        scrolled
          ? "border-b border-white/[0.06] bg-black/92 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <a href="#" className="flex items-center gap-2.5 font-head text-[22px] font-extrabold uppercase tracking-widest">
        <NavLogo />
        TANDEM <span className="text-red">CAR</span> HUB
      </a>

      <div className="hidden items-center gap-10 font-ui text-[11px] font-medium uppercase tracking-[0.15em] text-white md:flex">
        <a href="#services" className="transition-colors hover:text-white">
          Services
        </a>
        <a href="#work" className="transition-colors hover:text-white">
          Our Work
        </a>
        <a href="#process" className="transition-colors hover:text-white">
          Process
        </a>
        <a href="#faq" className="transition-colors hover:text-white">
          FAQ
        </a>
      </div>

      <a
        href={SITE_CONFIG.phoneHref}
        className="border border-red bg-transparent px-6 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-red hover:text-pure"
      >
        Book Now
      </a>
    </nav>
  );
};
