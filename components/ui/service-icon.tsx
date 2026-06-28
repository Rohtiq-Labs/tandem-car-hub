import type { ServiceItem } from "@/data/services";

type ServiceIconProps = {
  icon: ServiceItem["icon"];
};

export const ServiceIcon = ({ icon }: ServiceIconProps) => {
  const icons: Record<ServiceItem["icon"], React.ReactNode> = {
    ceramic: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <circle cx="24" cy="24" r="20" />
        <path d="M12 24 Q24 10 36 24 Q24 38 12 24Z" />
        <circle cx="24" cy="24" r="4" />
      </svg>
    ),
    ppf: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <rect x="8" y="8" width="32" height="32" rx="2" />
        <path d="M16 16 L32 16 L32 32 L16 32Z" strokeDasharray="4,2" />
        <path d="M20 24 L28 24" />
      </svg>
    ),
    tint: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <path d="M8 32 L8 16 Q8 10 14 10 L34 10 Q40 10 40 16 L40 32 Q40 38 34 38 L14 38 Q8 38 8 32Z" />
        <path d="M8 22 L40 22" />
        <path d="M16 10 L12 38" />
      </svg>
    ),
    wrap: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <path d="M10 38 L10 16 Q10 10 18 10 L38 10" />
        <path d="M14 38 Q14 32 20 32 L40 32 L40 12" strokeDasharray="3,2" />
        <path d="M30 20 L40 20" />
      </svg>
    ),
    detail: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <circle cx="24" cy="24" r="16" />
        <circle cx="24" cy="24" r="8" strokeDasharray="2,2" />
        <circle cx="24" cy="24" r="2" />
      </svg>
    ),
    dashcam: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <rect x="8" y="14" width="28" height="20" rx="3" />
        <circle cx="22" cy="24" r="6" />
        <circle cx="22" cy="24" r="2" />
        <path d="M36 18 L42 16 L42 32 L36 30" />
      </svg>
    ),
    headlight: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <ellipse cx="20" cy="24" rx="12" ry="14" />
        <path d="M32 20 L44 14" />
        <path d="M32 24 L46 24" />
        <path d="M32 28 L44 34" />
      </svg>
    ),
    mats: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <rect x="8" y="14" width="32" height="22" rx="4" />
        <path d="M14 20 L34 20" />
        <path d="M14 24 L34 24" />
        <path d="M14 28 L34 28" />
        <path d="M14 32 L26 32" />
      </svg>
    ),
    seats: (
      <svg viewBox="0 0 48 48" className="h-full w-full fill-none stroke-white/15 transition-colors group-hover:stroke-red">
        <path d="M10 38 L10 16 Q10 8 18 8 L30 8 Q38 8 38 16 L38 28 Q38 38 28 38Z" />
        <path d="M14 22 Q24 18 34 22" />
        <path d="M12 30 L36 30" />
      </svg>
    ),
  };

  return <>{icons[icon]}</>;
};
