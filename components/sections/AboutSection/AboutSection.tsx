import { BackgroundVideo } from "@/components/ui/background-video";
import { Reveal } from "@/components/ui/reveal";
import { SectionEyebrow } from "@/components/ui/section-eyebrow";
import { VIDEO_ASSETS } from "@/data/assets";

export const AboutSection = () => (
  <section id="about" className="relative overflow-hidden py-32 lg:py-40">
    <div className="pointer-events-none absolute top-1/2 left-[-2%] -translate-y-1/2 select-none font-head text-[clamp(120px,18vw,220px)] leading-none font-black uppercase tracking-tight whitespace-nowrap text-stroke-white-04">
      TANDEM
    </div>

    <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-20">
      <Reveal className="relative">
        <div className="absolute -top-6 -left-6 h-20 w-20 border-t border-l border-red/40" />
        <div className="relative aspect-[4/3] overflow-hidden bg-charcoal lg:aspect-[3/4]">
          <BackgroundVideo
            src={VIDEO_ASSETS.video02}
            ariaLabel="Ceramic coating water beading demonstration"
            overlayClassName="bg-[linear-gradient(135deg,rgba(200,16,46,0.06)_0%,transparent_60%),linear-gradient(180deg,transparent_60%,rgba(10,10,10,0.8)_100%)]"
          />
        </div>
        <div className="absolute -right-6 -bottom-6 z-[2] bg-red px-7 py-6">
          <div className="font-head text-5xl leading-none font-black text-pure">5★</div>
          <div className="mt-1 font-ui text-[9px] uppercase tracking-[0.2em] text-white">
            Rated in Winnipeg
          </div>
        </div>
      </Reveal>

      <div className="lg:pl-10">
        <Reveal>
          <SectionEyebrow>Our Story</SectionEyebrow>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mb-9 font-head text-[clamp(42px,5vw,68px)] leading-[0.92] font-black uppercase">
            No Cheap
            <br />
            Work.
            <br />
            <em className="not-italic text-stroke-white-25">Period.</em>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mb-12 text-[15px] leading-[1.85] text-white">
            At Tandem Car Hub, we believe every vehicle deserves to be treated like a piece
            of art. Based in Winnipeg&apos;s Brookside district, we&apos;re an automotive
            customization studio obsessed with perfection — whether it&apos;s a daily driver
            or a show car, every job gets our full attention.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <p className="-mt-5 text-[15px] leading-[1.85] text-white">
            From precision ceramic coatings that make water bead like mercury, to flawless
            PPF installs and colour-shifting vinyl wraps — we set the standard others try to
            follow.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);
