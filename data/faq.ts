export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "ceramic-time",
    question: "How long does ceramic coating take?",
    answer:
      "Ceramic coating typically takes 1–3 days depending on the condition of your paint and the package you choose. Paint correction beforehand is key to a perfect result — we don't skip this step.",
  },
  {
    id: "ppf-vs-ceramic",
    question: "What's the difference between PPF and ceramic coating?",
    answer:
      "PPF (Paint Protection Film) is a physical film that protects against rock chips, scratches, and physical damage. Ceramic coating is a chemical bond that adds hydrophobic properties, UV protection, and gloss enhancement. Many clients choose to combine both for maximum protection.",
  },
  {
    id: "vehicle-types",
    question: "Do you work on all vehicle types?",
    answer:
      "Yes — luxury sedans, pickup trucks, SUVs, performance cars, and daily drivers. Every vehicle gets the same level of care and attention regardless of make or model.",
  },
  {
    id: "booking",
    question: "How do I book an appointment?",
    answer:
      "Call or text us at 431-668-0221, or send a DM on Instagram. We'll get back to you quickly with availability and pricing for your specific vehicle and service.",
  },
  {
    id: "location",
    question: "Where are you located?",
    answer:
      "We're at 1995 Brookside Blvd, Unit 109 & 110 in Winnipeg, Manitoba. Easy access, ample parking, and a clean professional shop environment.",
  },
  {
    id: "pricing",
    question: "Can I see pricing before booking?",
    answer:
      "We have pricing available on our Instagram highlight. Pricing depends on vehicle size and service package. Contact us directly for an accurate quote on your specific vehicle — we'll be upfront with zero surprises.",
  },
];
