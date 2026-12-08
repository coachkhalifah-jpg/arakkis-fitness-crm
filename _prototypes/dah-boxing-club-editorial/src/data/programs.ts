export type ProgramOffer = {
  id: string;
  indexLabel: string;
  meta: string;
  titleLines: [string, string];
  lede: string;
  facts: { label: string; value: string }[];
  /** CMS/field name — surface only title + body on the page */
  seasonalNote?: {
    title: string;
    body: string;
  };
  howToBegin: {
    title: string;
    body: string;
  };
  objectives: string[];
  included: string[];
  focus: string[];
  registerHref: string;
  ctaLabel: string;
};

export const fightWithin: ProgramOffer = {
  id: "the-fight-within",
  indexLabel: "01",
  meta: "Adult boxing",
  titleLines: ["The fight", "within."],
  lede: "Learn boxing fundamentals, refine your technique and improve your physical conditioning over 12 weeks.",
  facts: [
    { label: "Who", value: "Adult men" },
    { label: "When", value: "Thu · 6:20 PM" },
    { label: "Experience", value: "All levels" },
    { label: "Price", value: "$69 × 3*" },
  ],
  seasonalNote: {
    title: "Training through Ramadan",
    body: "Adjusted pre-suhoor schedule.",
  },
  howToBegin: {
    title: "How to begin",
    body: "Experience two complimentary classes before committing.",
  },
  objectives: [
    "Boxing fundamentals with progressive coaching",
    "Movement, conditioning, defensive awareness",
    "Weekly accountability and discipline",
    "Respectful community environment",
  ],
  included: ["Coached training", "Take-home workouts", "Accountability"],
  focus: ["Fundamentals", "Defense", "Footwork", "Conditioning"],
  registerHref: "/register/dah-boxing-club",
  ctaLabel: "Book Free Class",
};

/** Second program for multi-program prototype toggle only */
export const openFloor: ProgramOffer = {
  id: "open-floor-conditioning",
  indexLabel: "02",
  meta: "Conditioning",
  titleLines: ["Open floor", "conditioning."],
  lede: "A shorter conditioning track that can run alongside the flagship season — work capacity, footwork, and stay connected between peaks.",
  facts: [
    { label: "Who", value: "Adult men" },
    { label: "When", value: "Sat · 9:00 AM" },
    { label: "Experience", value: "All levels" },
    { label: "Price", value: "$79 × 2*" },
  ],
  howToBegin: {
    title: "How to begin",
    body: "Experience one complimentary class before committing.",
  },
  objectives: [
    "Raise work capacity and movement quality",
    "Reinforce footwork under fatigue",
    "Stay connected to the club between seasons",
  ],
  included: ["Coached conditioning", "Footwork circuits", "Accountability"],
  focus: ["Conditioning", "Footwork", "Mobility"],
  registerHref: "/register/open-floor-conditioning-trial",
  ctaLabel: "Book Free Class",
};

export const allPrograms = [fightWithin, openFloor] as const;
