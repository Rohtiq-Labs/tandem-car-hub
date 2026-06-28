"use client";

import { useRef } from "react";
import { BackgroundVideo } from "@/components/ui/background-video";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/service-icon";
import { SERVICES } from "@/data/services";

export const ServicesSection = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track) return;
    track.dataset.dragging = "true";
    track.dataset.startX = String(e.pageX - track.offsetLeft);
    track.dataset.scrollLeft = String(track.scrollLeft);
    track.classList.add("cursor-grabbing");
  };

  const handleMouseUp = () => {
    const track = trackRef.current;
    if (!track) return;
    track.dataset.dragging = "false";
    track.classList.remove("cursor-grabbing");
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const track = trackRef.current;
    if (!track || track.dataset.dragging !== "true") return;
    e.preventDefault();
    const startX = Number(track.dataset.startX);
    const scrollLeft = Number(track.dataset.scrollLeft);
    const x = e.pageX - track.offsetLeft;
    track.scrollLeft = scrollLeft - (x - startX) * 1.5;
  };

  return (
    <section id="services" className="relative overflow-hidden bg-graphite py-32 lg:py-40">
      <div className="mx-auto mb-20 flex max-w-[1400px] flex-col items-start justify-between gap-4 px-6 md:px-10 lg:flex-row lg:items-end lg:px-20">
        <Reveal>
          <h2 className="font-head text-[clamp(48px,6vw,80px)] leading-[0.9] font-black uppercase">
            What We
            <br />
            <span className="text-stroke-white-20">Master</span>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="max-w-xs text-right text-sm leading-relaxed text-white lg:text-right max-lg:text-left">
            Drag to explore every service. Each one executed with obsessive attention to
            detail.
          </p>
        </Reveal>
      </div>

      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="services-track flex cursor-grab gap-0.5 overflow-x-auto px-6 md:px-10 lg:px-20"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              data-cursor-hover
              className="group relative aspect-[9/14] w-[260px] shrink-0 overflow-hidden bg-dark transition-[flex-basis] duration-500 hover:w-[440px] md:w-[340px]"
            >
              <BackgroundVideo
                src={service.videoSrc}
                ariaLabel={`${service.name.replace("\n", " ")} service showcase`}
                className="transition-transform duration-600 group-hover:scale-[1.04]"
                overlayClassName="bg-gradient-to-b from-transparent from-30% to-black/95"
              />
              <div className="absolute top-10 left-9 z-[2] flex h-12 w-12 items-center justify-center">
                <ServiceIcon icon={service.icon} />
              </div>
              <div className="absolute right-0 bottom-0 left-0 z-[2] p-9">
                <div className="mb-3 font-head text-[11px] font-bold tracking-[0.3em] text-red">
                  {service.num}
                </div>
                <h3 className="mb-3 font-head text-[28px] leading-tight font-extrabold uppercase whitespace-pre-line text-white">
                  {service.name}
                </h3>
                <p className="max-h-0 overflow-hidden text-xs leading-relaxed text-white opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-hover:text-white">
                  {service.description}
                </p>
                <div className="mt-5 flex translate-y-1.5 items-center gap-2 font-ui text-[10px] uppercase tracking-[0.2em] text-red opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Learn More
                  <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
                    <path
                      d="M0 5H14M14 5L10 1M14 5L10 9"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 left-0 z-[2] h-0.5 origin-left scale-x-0 bg-red transition-transform duration-400 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
