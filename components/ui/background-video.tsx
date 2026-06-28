type BackgroundVideoProps = {
  src: string;
  className?: string;
  overlayClassName?: string;
  ariaLabel?: string;
};

export const BackgroundVideo = ({
  src,
  className = "",
  overlayClassName = "",
  ariaLabel = "Background video",
}: BackgroundVideoProps) => (
  <div className={`absolute inset-0 overflow-hidden ${className}`}>
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
      aria-label={ariaLabel}
    >
      <source src={src} type="video/mp4" />
    </video>
    {overlayClassName ? <div className={`absolute inset-0 ${overlayClassName}`} /> : null}
  </div>
);
