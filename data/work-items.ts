import { VIDEO_ASSETS } from "@/data/assets";

export type WorkItem = {
  id: string;
  type: string;
  name: string;
  videoSrc: string;
  gridClass: string;
  minHeightClass: string;
};

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "ceramic",
    type: "Ceramic Coating",
    name: "Full Vehicle Treatment",
    videoSrc: VIDEO_ASSETS.video01,
    gridClass: "md:row-span-2 md:col-span-1 col-span-2",
    minHeightClass: "min-h-[280px] md:min-h-[580px]",
  },
  {
    id: "ppf",
    type: "Paint Protection Film",
    name: "Full Front Coverage",
    videoSrc: VIDEO_ASSETS.video02,
    gridClass: "",
    minHeightClass: "min-h-[280px]",
  },
  {
    id: "tint",
    type: "Window Tint — IR Ceramic",
    name: "Blacked Out Privacy",
    videoSrc: VIDEO_ASSETS.video03,
    gridClass: "",
    minHeightClass: "min-h-[280px]",
  },
  {
    id: "wrap",
    type: "Vinyl Wrap",
    name: "Full Colour Change",
    videoSrc: VIDEO_ASSETS.video04,
    gridClass: "",
    minHeightClass: "min-h-[280px]",
  },
  {
    id: "detail",
    type: "Premium Detailing",
    name: "Perfectly Detailed",
    videoSrc: VIDEO_ASSETS.video05,
    gridClass: "",
    minHeightClass: "min-h-[280px]",
  },
];
