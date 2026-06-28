import { Reveal } from "@/components/ui/reveal";
import { PROCESS_STEPS } from "@/data/process-steps";

export const ProcessSection = () => (
  <section id="process" className="relative overflow-hidden py-32 lg:py-48">
    <div className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-red/15 to-transparent md:block" />

    <div className="relative mx-auto max-w-[1000px] px-6 md:px-10 lg:px-20">
      <Reveal>
        <h2 className="mb-24 text-center font-head text-[clamp(48px,6vw,80px)] leading-[0.9] font-black uppercase">
          How It
          <br />
          <em className="not-italic text-stroke-white-15">Happens</em>
        </h2>
      </Reveal>

      <div className="relative">
        {PROCESS_STEPS.map((step, index) => {
          const isLeft = step.side === "left";
          const isLast = index === PROCESS_STEPS.length - 1;

          return (
            <Reveal key={step.title} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <div className="mb-0 grid grid-cols-1 gap-3 md:grid-cols-[1fr_60px_1fr]">
                <div
                  className={`pb-10 md:pb-15 md:pt-5 ${
                    isLeft
                      ? "md:text-right md:pr-10"
                      : "md:order-3 md:text-left md:pl-10 md:max-md:text-left"
                  } ${!isLeft ? "md:order-3" : ""}`}
                >
                  {isLeft && (
                    <>
                      <div className="mb-2.5 font-ui text-[9px] uppercase tracking-[0.3em] text-red">
                        {step.tag}
                      </div>
                      <h3 className="mb-2.5 font-head text-[28px] font-extrabold uppercase">
                        {step.title}
                      </h3>
                      <p
                        className={`max-w-[280px] text-[13px] leading-relaxed text-white ${isLeft ? "md:ml-auto" : ""}`}
                      >
                        {step.text}
                      </p>
                    </>
                  )}
                </div>

                <div className="hidden flex-col items-center md:flex md:order-2">
                  <div className="relative mt-7 h-4 w-4 shrink-0 rounded-full border-2 border-red bg-charcoal after:absolute after:-inset-1 after:rounded-full after:border after:border-red/20" />
                  {!isLast && (
                    <div className="min-h-10 w-px flex-1 bg-gradient-to-b from-red-dim to-red/10" />
                  )}
                </div>

                <div
                  className={`pb-10 md:pb-15 md:pt-5 ${
                    !isLeft ? "md:text-left md:pl-10" : "md:order-1 hidden md:block"
                  }`}
                >
                  {!isLeft && (
                    <>
                      <div className="mb-2.5 font-ui text-[9px] uppercase tracking-[0.3em] text-red">
                        {step.tag}
                      </div>
                      <h3 className="mb-2.5 font-head text-[28px] font-extrabold uppercase">
                        {step.title}
                      </h3>
                      <p className="max-w-[280px] text-[13px] leading-relaxed text-white">
                        {step.text}
                      </p>
                    </>
                  )}
                </div>

                {!isLeft && (
                  <div className="pb-10 md:hidden">
                    <div className="mb-2.5 font-ui text-[9px] uppercase tracking-[0.3em] text-red">
                      {step.tag}
                    </div>
                    <h3 className="mb-2.5 font-head text-[28px] font-extrabold uppercase">
                      {step.title}
                    </h3>
                    <p className="max-w-[280px] text-[13px] leading-relaxed text-white">
                      {step.text}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
