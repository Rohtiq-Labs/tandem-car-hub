"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { FAQ_ITEMS } from "@/data/faq";

export const FaqSection = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="overflow-hidden py-32 lg:py-40">
      <div className="mx-auto max-w-[900px] px-6 md:px-10 lg:px-20">
        <Reveal>
          <h2 className="mb-20 font-head text-[clamp(44px,5vw,72px)] leading-[0.9] font-black uppercase">
            Questions
            <br />
            <em className="text-red not-italic">Answered.</em>
          </h2>
        </Reveal>

        <div>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="overflow-hidden border-b border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-head text-[22px] leading-tight font-bold uppercase text-white transition-colors hover:text-red">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-350 ${
                      isOpen
                        ? "rotate-45 border-red bg-red"
                        : "border-white/10 bg-transparent"
                    }`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className={`h-3 w-3 fill-none stroke-2 ${isOpen ? "stroke-pure" : "stroke-white"}`}
                      aria-hidden="true"
                    >
                      <path d="M6 1V11M1 6H11" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-450 ease-out ${
                    isOpen ? "max-h-48" : "max-h-0"
                  }`}
                >
                  <p className="pb-7 text-sm leading-relaxed text-white">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
