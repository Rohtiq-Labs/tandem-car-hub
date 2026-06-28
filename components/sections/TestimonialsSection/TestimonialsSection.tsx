"use client";

import { useEffect, useState } from "react";
import { BackgroundVideo } from "@/components/ui/background-video";
import { Reveal } from "@/components/ui/reveal";
import { TESTIMONIALS } from "@/data/testimonials";

export const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;

  const setSlide = (n: number) => {
    setCurrent((n + total) % total);
  };

  useEffect(() => {
    const interval = setInterval(() => setSlide(current + 1), 5000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <section id="testimonials" className="relative overflow-hidden bg-graphite py-32 lg:py-40">
      <div
        className="pointer-events-none absolute -top-20 left-[60px] font-head text-[500px] leading-none font-black text-stroke-white-04"
        aria-hidden="true"
      >
        &quot;
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-20">
        <div className="mb-20 flex items-center justify-between">
          <Reveal>
            <h2 className="font-head text-[clamp(44px,5vw,72px)] leading-[0.9] font-black uppercase">
              What They
              <br />
              Say
            </h2>
          </Reveal>
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setSlide(current - 1)}
              className="flex h-12 w-12 items-center justify-center border border-white/10 bg-transparent transition-colors hover:border-red hover:bg-red-glow"
            >
              <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] fill-none stroke-white stroke-[1.5]" aria-hidden="true">
                <path d="M11 4L6 9L11 14" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setSlide(current + 1)}
              className="flex h-12 w-12 items-center justify-center border border-white/10 bg-transparent transition-colors hover:border-red hover:bg-red-glow"
            >
              <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] fill-none stroke-white stroke-[1.5]" aria-hidden="true">
                <path d="M7 4L12 9L7 14" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="grid w-full shrink-0 grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-20"
              >
                <div>
                  <p className="font-head text-[clamp(28px,3.5vw,48px)] leading-tight font-bold tracking-tight text-white">
                    {item.quote}
                    <em className="text-red not-italic">{item.highlight}</em>
                    {item.quoteEnd}
                  </p>
                  <div className="mt-9">
                    <div className="font-head text-lg font-bold uppercase">{item.name}</div>
                    <div className="font-ui text-[11px] uppercase tracking-widest text-red">
                      {item.vehicle}
                    </div>
                    <div className="mt-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="star" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="relative hidden aspect-[3/4] overflow-hidden bg-dark lg:block">
                  <BackgroundVideo
                    src={item.videoSrc}
                    ariaLabel={`Work showcase for ${item.name}`}
                    overlayClassName="bg-gradient-to-b from-transparent to-black/80"
                  />
                  <div className="absolute top-6 right-6 z-[2] bg-red px-3.5 py-2 font-head text-xs font-bold tracking-widest uppercase">
                    5★ Google
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-0.5 transition-all duration-300 ${
                i === current ? "w-12 bg-red" : "w-6 bg-white/15"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
