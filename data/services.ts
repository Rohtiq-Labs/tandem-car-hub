import { getVideoByIndex } from "@/data/assets";

export type ServiceItem = {
  id: string;
  num: string;
  name: string;
  description: string;
  videoSrc: string;
  icon: "ceramic" | "ppf" | "tint" | "wrap" | "detail" | "dashcam" | "headlight" | "mats" | "seats";
};

export const SERVICES: ServiceItem[] = [
  {
    id: "ceramic",
    num: "01",
    name: "Ceramic\nCoating",
    description:
      "9H hardness protection with hydrophobic properties. Makes water bead like mercury. Lasts years, not months.",
    videoSrc: getVideoByIndex(0),
    icon: "ceramic",
  },
  {
    id: "ppf",
    num: "02",
    name: "Paint\nProtection\nFilm",
    description:
      "Self-healing PPF shields your paint from rock chips, scratches, and UV. Invisible armour for your investment.",
    videoSrc: getVideoByIndex(1),
    icon: "ppf",
  },
  {
    id: "tint",
    num: "03",
    name: "Window\nTint",
    description:
      "IR ceramic tint that blocks heat and UV. Blacked-out privacy, cooler cabin, no phone signal interference.",
    videoSrc: getVideoByIndex(2),
    icon: "tint",
  },
  {
    id: "wrap",
    num: "04",
    name: "Vinyl\nWrapping",
    description:
      "Full vehicle colour changes, partial wraps, and custom graphics. Matte, gloss, chrome, satin — you choose.",
    videoSrc: getVideoByIndex(3),
    icon: "wrap",
  },
  {
    id: "detail",
    num: "05",
    name: "Premium\nDetailing",
    description:
      "Interior and exterior detailing that restores your vehicle to showroom condition. Every surface, every time.",
    videoSrc: getVideoByIndex(4),
    icon: "detail",
  },
  {
    id: "dashcam",
    num: "06",
    name: "Dash Cam\nInstall",
    description:
      "Professional hardwired installation. Clean, hidden wiring. Front, rear, and interior coverage options.",
    videoSrc: getVideoByIndex(5),
    icon: "dashcam",
  },
  {
    id: "headlight",
    num: "07",
    name: "Headlight\nRestoration",
    description:
      "Before & after that speaks for itself. Faded, yellowed headlights restored to crystal clarity.",
    videoSrc: getVideoByIndex(6),
    icon: "headlight",
  },
  {
    id: "mats",
    num: "08",
    name: "Custom\nCar Mats",
    description:
      "Edge-to-edge custom floor mats fitted precisely to your vehicle. Protect your interior in style.",
    videoSrc: getVideoByIndex(7),
    icon: "mats",
  },
  {
    id: "seats",
    num: "09",
    name: "Seat\nCovers",
    description:
      "Premium seat covers that protect and elevate your interior. Custom fit for luxury and truck vehicles.",
    videoSrc: getVideoByIndex(8),
    icon: "seats",
  },
];
