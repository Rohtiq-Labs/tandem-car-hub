import { BackgroundVideo } from "@/components/ui/background-video";
import { BtnGhost } from "@/components/ui/btn-ghost";
import { Reveal } from "@/components/ui/reveal";
import { SITE_CONFIG } from "@/data/site-config";
import { WORK_ITEMS } from "@/data/work-items";

export const WorkSection = () => (
  <section id="work" className="relative bg-graphite py-32 lg:py-40">
    <div className="mx-auto mb-15 max-w-[1400px] px-6 md:px-10 lg:px-20">
      <Reveal>
        <h2 className="mb-6 font-head text-[clamp(56px,7vw,100px)] leading-[0.88] font-black uppercase">
          Featured
          <br />
          <em className="not-italic text-stroke-white-15">Work</em>
        </h2>
      </Reveal>
      <Reveal delay={1}>
        <p className="font-ui text-[13px] font-medium uppercase tracking-widest text-white">
          // Selected Projects from Winnipeg & Area
        </p>
      </Reveal>
    </div>

    <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-[3px] px-6 md:px-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:px-20">
      {WORK_ITEMS.map((item) => (
        <article
          key={item.id}
          data-cursor-hover
          className={`group relative overflow-hidden bg-dark ${item.gridClass}`}
        >
          <div
            className={`relative h-full w-full overflow-hidden transition-transform duration-700 ease-out group-hover:scale-105 ${item.minHeightClass}`}
          >
            <BackgroundVideo
              src={item.videoSrc}
              ariaLabel={`${item.type} — ${item.name}`}
              overlayClassName="bg-black/20"
            />
          </div>
          <div className="absolute -top-1/2 -left-3/4 h-[200%] w-1/2 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent transition-all duration-800 group-hover:left-[125%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/90 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          <div className="absolute right-0 bottom-0 left-0 translate-y-2.5 p-7 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="mb-1.5 font-ui text-[9px] uppercase tracking-[0.25em] text-red">
              {item.type}
            </div>
            <div className="font-head text-xl font-extrabold uppercase">{item.name}</div>
          </div>
        </article>
      ))}
    </div>

    <div className="mt-16 text-center">
      <BtnGhost
        href={SITE_CONFIG.social.instagram}
        external
        className="text-white tracking-[0.2em]"
      >
        See More on Instagram
      </BtnGhost>
    </div>
  </section>
);
