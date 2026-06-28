export type WhyStatement = {
  num: string;
  title: string;
  text: string;
  statValue: string;
  statSuffix?: string;
  statLabel: string;
};

export const WHY_STATEMENTS: WhyStatement[] = [
  {
    num: "01",
    title: "We Don't Rush Your Vehicle",
    text: "Every job gets the time it deserves. No cutting corners, no overselling. Just proper work done right.",
    statValue: "100",
    statSuffix: "%",
    statLabel: "Dedicated Attention",
  },
  {
    num: "02",
    title: "Premium Products Only",
    text: "We use industry-leading brands like Crystal Serum for ceramic coatings. If it doesn't make the cut, we don't use it.",
    statValue: "9",
    statSuffix: "H",
    statLabel: "Ceramic Hardness",
  },
  {
    num: "03",
    title: "All Vehicles Welcome",
    text: "Luxury SUVs, performance cars, daily drivers, trucks — if you love your vehicle, we'll treat it accordingly.",
    statValue: "All",
    statSuffix: "+",
    statLabel: "Vehicle Types",
  },
  {
    num: "04",
    title: "One Location, Everything You Need",
    text: "PPF, tint, wrap, ceramic, detailing, dash cams, mats, seat covers — stop shopping around. We do it all.",
    statValue: "9",
    statSuffix: "+",
    statLabel: "Services In-House",
  },
];
