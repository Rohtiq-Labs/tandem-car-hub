import { VIDEO_ASSETS } from "@/data/assets";

export type Testimonial = {
  id: string;
  quote: string;
  highlight: string;
  quoteEnd: string;
  name: string;
  vehicle: string;
  videoSrc: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "jordan",
    quote:
      '"Got my Outlander done — ceramic tint and custom floor mats. The shop is ',
    highlight: "professional, clean",
    quoteEnd:
      ', and the results exceeded my expectations. This is the only place I trust in Winnipeg."',
    name: "Jordan M.",
    vehicle: "2023 Mitsubishi Outlander",
    videoSrc: VIDEO_ASSETS.video03,
  },
  {
    id: "mike",
    quote:
      '"Brought my truck in for a windshield sticker and left wanting a full wrap. The team is ',
    highlight: "knowledgeable and passionate",
    quoteEnd:
      '. Best auto shop experience I\'ve had anywhere."',
    name: "Mike R.",
    vehicle: "2022 Ram 1500 TRX",
    videoSrc: VIDEO_ASSETS.video04,
  },
  {
    id: "sarah",
    quote:
      '"Headlight restoration was ',
    highlight: "night and day",
    quoteEnd:
      '. I\'ve been to three places before — nobody came close to the results Tandem delivered. I won\'t go anywhere else for my car ever again."',
    name: "Sarah K.",
    vehicle: "2018 Honda Pilot",
    videoSrc: VIDEO_ASSETS.video05,
  },
];
