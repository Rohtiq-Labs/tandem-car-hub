"use client";

import { useEffect, useRef } from "react";
import { BackgroundVideo } from "@/components/ui/background-video";
import { BtnGhost } from "@/components/ui/btn-ghost";
import { BtnPrimary } from "@/components/ui/btn-primary";
import { VIDEO_ASSETS } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

export const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const scene = sceneRef.current;
    const light = lightRef.current;
    if (!hero || !scene || !light) return;

    const onScroll = () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        scene.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      light.style.transform = `translate(${x * 30}px, ${y * 20}px)`;
    };

    window.addEventListener("scroll", onScroll);
    hero.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      hero.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex h-screen min-h-[700px] items-end overflow-hidden bg-black"
    >
      <div ref={sceneRef} className="absolute inset-0 overflow-hidden">
        <BackgroundVideo
          src={VIDEO_ASSETS.video01}
          ariaLabel="Automotive detailing showcase"
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div
          ref={lightRef}
          className="animate-sweep absolute top-[10%] left-[20%] h-[40%] w-[60%] bg-[radial-gradient(ellipse_at_center,rgba(200,16,46,0.08)_0%,transparent_70%)]"
        />
      </div>

      <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(10,10,10,0.2)_0%,rgba(10,10,10,0)_30%,rgba(10,10,10,0.6)_70%,rgba(10,10,10,1)_100%),linear-gradient(90deg,rgba(10,10,10,0.6)_0%,transparent_60%)]" />

      <div className="relative z-[2] max-w-[900px] px-6 pb-20 md:px-10 lg:px-20 lg:pb-20">
        <div
          className="mb-5 flex items-center gap-3 font-ui text-[11px] font-medium uppercase tracking-[0.25em] text-red opacity-0 before:block before:h-px before:w-8 before:bg-red"
          style={{ animation: "fadeUp 0.8s 0.3s ease forwards" }}
        >
          Winnipeg&apos;s Finest Auto Studio
        </div>
        <h1
          className="mb-8 font-head text-[clamp(56px,10vw,140px)] leading-[0.88] font-black uppercase tracking-tight opacity-0"
          style={{ animation: "fadeUp 0.9s 0.5s ease forwards" }}
        >
          Built
          <br />
          For The
          <br />
          <em className="not-italic text-stroke-white-25">Obsessed.</em>
        </h1>
        <p
          className="mb-11 max-w-[380px] text-[15px] leading-relaxed text-white opacity-0"
          style={{ animation: "fadeUp 0.9s 0.7s ease forwards" }}
        >
          Premium ceramic coatings, paint protection film, window tint, vinyl wraps, and
          detailing. Your vehicle deserves the best.
        </p>
        <div
          className="flex items-center gap-8 opacity-0"
          style={{ animation: "fadeUp 0.9s 0.9s ease forwards" }}
        >
          <BtnPrimary href={SITE_CONFIG.phoneHref}>
            Book Now
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M2 7H12M12 7L8 3M12 7L8 11"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </BtnPrimary>
          <BtnGhost href="#work">View Our Work</BtnGhost>
        </div>
      </div>

      <div
        className="absolute right-10 bottom-10 z-[2] hidden items-center gap-4 font-ui text-[9px] uppercase tracking-[0.2em] text-white opacity-0 after:h-[60px] after:w-px after:bg-gradient-to-b after:from-steel after:to-transparent lg:flex"
        style={{ writingMode: "vertical-rl", animation: "fadeIn 1s 1.4s ease forwards" }}
      >
        Scroll to Explore
      </div>
    </section>
  );
};
