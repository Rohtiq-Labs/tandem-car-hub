import { BackgroundVideo } from "@/components/ui/background-video";
import { BtnPrimary } from "@/components/ui/btn-primary";
import { Reveal } from "@/components/ui/reveal";
import { VIDEO_ASSETS } from "@/data/assets";
import { SITE_CONFIG } from "@/data/site-config";

export const CtaSection = () => (
  <section
    id="book"
    className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-black"
  >
    <div className="absolute inset-0">
      <BackgroundVideo
        src={VIDEO_ASSETS.video05}
        ariaLabel="Automotive customization showcase"
        overlayClassName="bg-black/70"
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(200,16,46,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,16,46,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="animate-pulse-glow absolute top-1/2 left-1/2 z-[1] h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(200,16,46,0.12)_0%,transparent_70%)]" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/80 from-0% via-transparent via-30% to-black/80 to-100%" />
    </div>

    <div className="relative z-[2] max-w-[900px] px-10 text-center">
      <Reveal>
        <div className="mb-7 font-ui text-[11px] uppercase tracking-[0.3em] text-red">
          Winnipeg, Manitoba · Est. 2024
        </div>
      </Reveal>
      <Reveal delay={1}>
        <h2 className="mb-10 font-head text-[clamp(52px,9vw,128px)] leading-[0.86] font-black uppercase tracking-tight">
          Your Car
          <br />
          Deserves
          <br />
          <em className="not-italic text-stroke-white-20">Better.</em>
        </h2>
      </Reveal>
      <Reveal delay={2}>
        <p className="mx-auto mb-12 max-w-[480px] text-[15px] leading-relaxed text-white">
          Stop settling. Book Winnipeg&apos;s most detail-obsessed automotive customization
          team today.
        </p>
      </Reveal>
      <Reveal delay={3}>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <BtnPrimary href={SITE_CONFIG.phoneHref} className="px-11 py-[18px] text-[13px]">
            Call {SITE_CONFIG.phone}
          </BtnPrimary>
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-white/15 pb-0.5 font-head text-[22px] font-bold tracking-wide text-white transition-colors hover:border-red hover:text-red"
          >
            DM on Instagram
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);
