/**
 * Program-specific commercial information + live registration destinations.
 * Pricing, dates, and policies are provisional until approved.
 */

export type TrainingStage = {
  id: "prepare" | "learn" | "apply" | "condition";
  title: string;
  summary: string;
};

export type ScheduleEntry = {
  label: string;
  detail: string;
};

export type ProgramOffer = {
  id: string;
  indexLabel: string;
  meta: string;
  name: string;
  titleLines: [string, string];
  lede: string;
  seasonLabel: string;
  seasonStart: string;
  seasonEnd: string;
  audience: string;
  experience: string;
  location: string;
  scheduleSummary: string;
  scheduleFull: ScheduleEntry[];
  capacityPaid: number;
  pricingInstallments: string;
  pricingTotal: string;
  trialOffer: string;
  /** CMS seasonal callout — surface title + body only */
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
  trainingMethod: TrainingStage[];
  registerHref: string;
  ctaLabel: string;
  pricingDisclaimer: string;
};

export const trainingMethodDefault: TrainingStage[] = [
  {
    id: "prepare",
    title: "Prepare",
    summary: "Warm-up and mobility to arrive ready to train.",
  },
  {
    id: "learn",
    title: "Learn",
    summary: "Guided technique and shadowboxing with progressive coaching.",
  },
  {
    id: "apply",
    title: "Apply",
    summary: "Coached drills and mittwork that put skills under pressure.",
  },
  {
    id: "condition",
    title: "Condition",
    summary: "Physical conditioning that builds capacity over the season.",
  },
];

export const fightWithin: ProgramOffer = {
  id: "the-fight-within",
  indexLabel: "01",
  meta: "Adult boxing",
  name: "The Fight Within",
  titleLines: ["The fight", "within."],
  lede: "Learn boxing fundamentals, refine your technique and improve your physical conditioning over 12 weeks.",
  seasonLabel: "Winter 2027",
  seasonStart: "Jan 8, 2027",
  seasonEnd: "Apr 1, 2027",
  audience: "Adult men",
  experience: "All levels",
  location: "Falls Church, VA — venue TBD*",
  scheduleSummary: "Thu · 6:20–7:20 PM",
  scheduleFull: [
    { label: "Regular sessions", detail: "Thursdays, 6:20–7:20 PM" },
    { label: "Season window", detail: "Jan 8 – Apr 1, 2027 (12 weeks)" },
    {
      label: "Ramadan adjustment",
      detail: "Proposed pre-suhoor training (time pending confirmation)",
    },
    {
      label: "Make-up / holidays",
      detail: "Policy placeholder — confirm with coach before enrollment",
    },
  ],
  capacityPaid: 10,
  pricingInstallments: "3 × $69",
  pricingTotal: "$207",
  trialOffer: "Two complimentary classes",
  seasonalNote: {
    title: "Training through Ramadan",
    body: "Adjusted pre-suhoor schedule (provisional).",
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
  trainingMethod: trainingMethodDefault,
  registerHref: "/register/the-fight-within-trial",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

/** Second program for multi-program prototype toggle only */
export const openFloor: ProgramOffer = {
  id: "open-floor-conditioning",
  indexLabel: "02",
  meta: "Conditioning",
  name: "Open Floor Conditioning",
  titleLines: ["Open floor", "conditioning."],
  lede: "A shorter conditioning track that can run alongside the flagship season — work capacity, footwork, and stay connected between peaks.",
  seasonLabel: "Winter 2027",
  seasonStart: "Jan 10, 2027",
  seasonEnd: "Mar 6, 2027",
  audience: "Adult men",
  experience: "All levels",
  location: "Falls Church, VA — venue TBD*",
  scheduleSummary: "Sat · 9:00–10:00 AM",
  scheduleFull: [
    { label: "Regular sessions", detail: "Saturdays, 9:00–10:00 AM" },
    { label: "Season window", detail: "Jan 10 – Mar 6, 2027 (8 weeks)" },
    {
      label: "Holidays",
      detail: "Policy placeholder — confirm with coach before enrollment",
    },
  ],
  capacityPaid: 12,
  pricingInstallments: "2 × $79",
  pricingTotal: "$158",
  trialOffer: "One complimentary class",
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
  trainingMethod: trainingMethodDefault,
  registerHref: "/register/open-floor-conditioning-trial",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

/** Third program for 3-program prototype QA only */
export const footworkLab: ProgramOffer = {
  id: "footwork-lab",
  indexLabel: "03",
  meta: "Movement",
  name: "Footwork Lab",
  titleLines: ["Footwork", "lab."],
  lede: "A focused movement block for athletes who want cleaner footwork, balance, and ring awareness alongside the main season.",
  seasonLabel: "Winter 2027",
  seasonStart: "Feb 3, 2027",
  seasonEnd: "Mar 24, 2027",
  audience: "Adult men",
  experience: "Some boxing preferred",
  location: "Falls Church, VA — venue TBD*",
  scheduleSummary: "Wed · 7:30–8:30 PM",
  scheduleFull: [
    { label: "Regular sessions", detail: "Wednesdays, 7:30–8:30 PM" },
    { label: "Season window", detail: "Feb 3 – Mar 24, 2027 (8 weeks)" },
    {
      label: "Holidays",
      detail: "Policy placeholder — confirm with coach before enrollment",
    },
  ],
  capacityPaid: 8,
  pricingInstallments: "2 × $59",
  pricingTotal: "$118",
  trialOffer: "One complimentary class",
  howToBegin: {
    title: "How to begin",
    body: "Experience one complimentary class before committing.",
  },
  objectives: [
    "Improve balance, angles, and exit footwork",
    "Build ring awareness under fatigue",
    "Carry cleaner movement into seasonal sparring prep",
  ],
  included: ["Coached footwork circuits", "Shadowboxing progressions", "Accountability"],
  focus: ["Footwork", "Balance", "Angles"],
  trainingMethod: trainingMethodDefault,
  registerHref: "/register/footwork-lab-trial",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

export const allPrograms = [fightWithin, openFloor, footworkLab] as const;

export type ProgramCount = 1 | 2 | 3;

export function programsForCount(count: ProgramCount): ProgramOffer[] {
  return allPrograms.slice(0, count).map((p) => ({ ...p }));
}

export function primaryCtaHref(programs: ProgramOffer[]): string {
  if (programs.length === 1) return programs[0].registerHref;
  return "#programs";
}

export function primaryCtaLabel(programs: ProgramOffer[]): string {
  if (programs.length === 1) return programs[0].ctaLabel;
  return "View current programs";
}
