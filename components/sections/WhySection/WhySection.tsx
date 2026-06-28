import { Reveal } from "@/components/ui/reveal";
import { WHY_STATEMENTS } from "@/data/why-statements";

export const WhySection = () => (
  <section id="why" className="relative overflow-hidden py-32 lg:py-48">
    <div className="pointer-events-none absolute top-1/2 right-[-2%] -translate-y-1/2 font-head text-[clamp(180px,25vw,360px)] leading-none font-black text-stroke-white-04">
      TCH
    </div>

    <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-20">
      <div className="mb-24 grid grid-cols-1 items-end gap-5 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 className="font-head text-[clamp(48px,6vw,88px)] leading-[0.88] font-black uppercase">
            The Tandem
            <br />
            <em className="not-italic text-stroke-white-20">Difference</em>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="pt-5 text-[15px] leading-relaxed text-white">
            We don&apos;t just do auto work. We raise the standard for what automotive
            customization should feel like in Winnipeg.
          </p>
        </Reveal>
      </div>

      <div className="flex flex-col">
        {WHY_STATEMENTS.map((item, i) => (
          <Reveal key={item.num} delay={(i % 4) as 0 | 1 | 2 | 3}>
            <article className="group relative grid grid-cols-[60px_1fr] items-center gap-5 overflow-hidden border-b border-white/[0.06] py-12 transition-all hover:py-12 md:grid-cols-[120px_1fr_200px] md:gap-10 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-0 before:bg-red/[0.04] before:transition-all before:duration-500 hover:before:w-full">
              <div className="relative font-head text-[64px] leading-none font-black text-stroke-white-10 transition-all group-hover:text-red group-hover:[-webkit-text-stroke:0]">
                {item.num}
              </div>
              <div className="relative">
                <h3 className="mb-2 font-head text-[28px] font-bold uppercase">
                  {item.title}
                </h3>
                <p className="max-w-[500px] text-[13px] leading-relaxed text-white">
                  {item.text}
                </p>
              </div>
              <div className="relative hidden text-right md:block">
                <div className="font-head text-5xl leading-none font-black text-white">
                  {item.statValue}
                  <span className="text-red">{item.statSuffix}</span>
                </div>
                <div className="mt-1 font-ui text-[9px] uppercase tracking-[0.2em] text-white">
                  {item.statLabel}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
