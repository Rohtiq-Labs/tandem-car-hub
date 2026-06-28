export type ProcessStep = {
  tag: string;
  title: string;
  text: string;
  side: "left" | "right";
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    tag: "Step One",
    title: "Book Your Consult",
    text: "Call or DM us with your vehicle and what you're looking for. We'll give you honest advice, not an upsell.",
    side: "left",
  },
  {
    tag: "Step Two",
    title: "Vehicle Inspection",
    text: "We assess your paint, surface condition, and requirements. Every vehicle tells us what it needs.",
    side: "right",
  },
  {
    tag: "Step Three",
    title: "The Work Begins",
    text: "From decontamination to final coat — every stage is meticulous. No shortcuts, no compromises.",
    side: "left",
  },
  {
    tag: "Step Four",
    title: "Drive Away Proud",
    text: "Final inspection, care instructions, and handoff. Your vehicle leaves looking better than the day it was built.",
    side: "right",
  },
];
