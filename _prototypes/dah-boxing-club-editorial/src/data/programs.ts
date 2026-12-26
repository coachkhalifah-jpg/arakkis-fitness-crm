/**
 * Program-specific commercial information + registration destinations.
 * Visual/commercial baseline: tip DoR. Production register hrefs come from
 * `config/launch.ts` + env (`VITE_DAH_REGISTER_SLUG`, `VITE_CENTER_DC_REGISTER_SLUG`, `VITE_PUBLIC_REGISTRATION_ENABLED`).
 * Stub `registerHref` values below must stay empty — never ship freeze `-trial` placeholders.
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

export type SeasonIncludedPillar = {
  title: "Learn" | "Practice" | "Progress";
  items: string[];
};

/**
 * Source of truth for pricing, trials, and seasonal schedule variants.
 * Display strings (facts, FAQ, how-to-begin) derive from this — do not hardcode separately.
 */
export type ProgramCommercial = {
  seasonWeeks: number;
  totalPriceLabel: string;
  installmentAmountLabel: string;
  installmentCount: number;
  /** Human-readable installment due dates in order */
  installmentDates: string[];
  trialSessionCount: number;
  /** When present, Ramadan FAQ + seasonal note apply for this program */
  ramadanTraining?: {
    /** Clock window shown in UI, e.g. "10:00–11:00 PM" */
    scheduleLabel: string;
    /** Training window relative to prayer, e.g. "post-taraweeh" */
    windowLabel: "pre-suhoor" | "post-taraweeh";
  };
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
  /** Derived from `commercial` — kept for existing program surfaces */
  pricingInstallments: string;
  pricingTotal: string;
  trialOffer: string;
  commercial: ProgramCommercial;
  /** CMS seasonal callout — surface title + body only */
  seasonalNote?: {
    title: string;
    body: string;
  };
  howToBegin: {
    title: string;
    body: string;
  };
  /** Combined outcomes (former objectives + focus) */
  whatYoullLearn: string[];
  /** The season / what’s included — Learn · Practice · Progress */
  seasonIncluded: SeasonIncludedPillar[];
  trainingMethod: TrainingStage[];
  registerHref: string;
  ctaLabel: string;
  pricingDisclaimer: string;
};

export function trialOfferLabel(count: number): string {
  if (count <= 0) return "Complimentary trial";
  if (count === 1) return "One complimentary class";
  if (count === 2) return "Two complimentary classes";
  return `${count} complimentary classes`;
}

export function trialSessionsPhrase(count: number): string {
  if (count === 1) return "one complimentary training session";
  if (count === 2) return "two complimentary training sessions";
  return `${count} complimentary training sessions`;
}

export function formatInstallmentsLabel(commercial: ProgramCommercial): string {
  return `${commercial.installmentCount} × ${commercial.installmentAmountLabel}`;
}

export function formatInstallmentDates(dates: string[]): string {
  if (dates.length === 0) return "";
  if (dates.length === 1) return dates[0];
  if (dates.length === 2) return `${dates[0]} and ${dates[1]}`;
  return `${dates.slice(0, -1).join(", ")} and ${dates[dates.length - 1]}`;
}

function deriveOfferFields(
  commercial: ProgramCommercial,
): Pick<
  ProgramOffer,
  "pricingInstallments" | "pricingTotal" | "trialOffer" | "howToBegin" | "seasonalNote"
> {
  const trial = trialOfferLabel(commercial.trialSessionCount);
  const howToBegin = {
    title: "How to begin",
    body: `Experience ${trialSessionsPhrase(commercial.trialSessionCount)} before committing.`,
  };
  const seasonalNote = commercial.ramadanTraining
    ? {
        title: "Training through Ramadan",
        body: `Adjusted ${commercial.ramadanTraining.windowLabel} schedule (${commercial.ramadanTraining.scheduleLabel}).`,
      }
    : undefined;
  return {
    pricingInstallments: formatInstallmentsLabel(commercial),
    pricingTotal: commercial.totalPriceLabel,
    trialOffer: trial,
    howToBegin,
    seasonalNote,
  };
}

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

const seasonIncludedDefault: SeasonIncludedPillar[] = [
  {
    title: "Learn",
    items: [
      "12 coached training sessions",
      "Progressive boxing curriculum",
      "Individual coaching feedback",
    ],
  },
  {
    title: "Practice",
    items: ["Take-home workouts", "Boxing technique videos", "General nutrition education"],
  },
  {
    title: "Progress",
    items: ["Weekly accountability messages", "End-of-season progress summary"],
  },
];

const fightWithinCommercial: ProgramCommercial = {
  seasonWeeks: 12,
  totalPriceLabel: "$207",
  installmentAmountLabel: "$69",
  installmentCount: 3,
  installmentDates: ["January 14", "February 11", "March 11"],
  trialSessionCount: 2,
  ramadanTraining: {
    scheduleLabel: "10:00–11:00 PM",
    windowLabel: "post-taraweeh",
  },
};

const fightWithinDerived = deriveOfferFields(fightWithinCommercial);

export const fightWithin: ProgramOffer = {
  id: "the-fight-within",
  indexLabel: "01",
  meta: "Adult boxing",
  name: "The Fight Within",
  titleLines: ["The fight", "within."],
  lede: "Learn boxing fundamentals, refine your technique and improve your physical conditioning over 12 weeks.",
  seasonLabel: "Winter 2027",
  seasonStart: "Jan 14, 2027",
  seasonEnd: "Apr 1, 2027",
  audience: "Adult men",
  experience: "All levels",
  location: "Falls Church, VA — venue TBD*",
  scheduleSummary: "Thu · 6:20–7:20 PM",
  scheduleFull: [
    { label: "Regular sessions", detail: "Thursdays, 6:20–7:20 PM" },
    {
      label: "Season window",
      detail: `Jan 14 – Apr 1, 2027 (${fightWithinCommercial.seasonWeeks} weeks)`,
    },
    {
      label: "Ramadan adjustment",
      detail: `Post-taraweeh training ${fightWithinCommercial.ramadanTraining!.scheduleLabel}`,
    },
    {
      label: "Make-up / holidays",
      detail: "Confirm holiday and make-up handling with your coach before enrollment",
    },
  ],
  capacityPaid: 10,
  commercial: fightWithinCommercial,
  ...fightWithinDerived,
  whatYoullLearn: [
    "Boxing fundamentals with progressive coaching",
    "Defense, footwork, and movement",
    "Physical conditioning and defensive awareness",
    "Weekly accountability and discipline",
    "Respectful community environment",
  ],
  seasonIncluded: seasonIncludedDefault,
  trainingMethod: trainingMethodDefault,
  // Stub only — production href comes from env-gated launch resolver.
  registerHref: "",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

/** Second program for multi-program prototype toggle only */
const openFloorCommercial: ProgramCommercial = {
  seasonWeeks: 8,
  totalPriceLabel: "$158",
  installmentAmountLabel: "$79",
  installmentCount: 2,
  installmentDates: ["January 17", "February 14"],
  trialSessionCount: 1,
};

const openFloorDerived = deriveOfferFields(openFloorCommercial);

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
    {
      label: "Season window",
      detail: `Jan 10 – Mar 6, 2027 (${openFloorCommercial.seasonWeeks} weeks)`,
    },
    {
      label: "Holidays",
      detail: "Confirm holiday handling with your coach before enrollment",
    },
  ],
  capacityPaid: 12,
  commercial: openFloorCommercial,
  ...openFloorDerived,
  whatYoullLearn: [
    "Raise work capacity and movement quality",
    "Conditioning, footwork, and mobility",
    "Reinforce footwork under fatigue",
    "Stay connected to the club between seasons",
  ],
  seasonIncluded: [
    {
      title: "Learn",
      items: [
        "8 coached training sessions",
        "Progressive conditioning curriculum",
        "Individual coaching feedback",
      ],
    },
    ...seasonIncludedDefault.slice(1),
  ],
  trainingMethod: trainingMethodDefault,
  registerHref: "",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

/** Third program for 3-program prototype QA only */
const footworkLabCommercial: ProgramCommercial = {
  seasonWeeks: 8,
  totalPriceLabel: "$118",
  installmentAmountLabel: "$59",
  installmentCount: 2,
  installmentDates: ["February 10", "March 10"],
  trialSessionCount: 1,
};

const footworkLabDerived = deriveOfferFields(footworkLabCommercial);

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
    {
      label: "Season window",
      detail: `Feb 3 – Mar 24, 2027 (${footworkLabCommercial.seasonWeeks} weeks)`,
    },
    {
      label: "Holidays",
      detail: "Confirm holiday handling with your coach before enrollment",
    },
  ],
  capacityPaid: 8,
  commercial: footworkLabCommercial,
  ...footworkLabDerived,
  whatYoullLearn: [
    "Improve balance, angles, and exit footwork",
    "Footwork, balance, and ring angles",
    "Build ring awareness under fatigue",
    "Carry cleaner movement into seasonal sparring prep",
  ],
  seasonIncluded: [
    {
      title: "Learn",
      items: [
        "8 coached training sessions",
        "Progressive footwork curriculum",
        "Individual coaching feedback",
      ],
    },
    ...seasonIncludedDefault.slice(1),
  ],
  trainingMethod: trainingMethodDefault,
  registerHref: "",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Illustrative price and venue pending approval.",
};

/** Center DC / SUMUD — DAH logistics, price, and Ramadan times are not inherited. */
const centerDcCommercial: ProgramCommercial = {
  seasonWeeks: 12,
  totalPriceLabel: "Pricing TBD*",
  installmentAmountLabel: "TBD*",
  installmentCount: 3,
  installmentDates: ["TBD", "TBD", "TBD"],
  trialSessionCount: 2,
};

const centerDcDerived = deriveOfferFields(centerDcCommercial);

export const centerDcFightWithin: ProgramOffer = {
  id: "sumud",
  indexLabel: "01",
  meta: "Boxing & conditioning",
  name: "SUMUD",
  titleLines: ["SUMUD", "صمود"],
  lede: "The art of standing firm. Learn to box, improve your conditioning and develop composure under pressure.",
  seasonLabel: "Winter 2027",
  seasonStart: "TBD",
  seasonEnd: "TBD",
  audience: "Adult men",
  experience: "All levels",
  location: "Washington DC — venue TBD*",
  scheduleSummary: "Wed Thu · 6:20–7:20 PM",
  scheduleFull: [
    { label: "Regular sessions", detail: "Wednesdays and Thursdays, 6:20–7:20 PM*" },
    { label: "Season window", detail: "Season dates TBD*" },
    { label: "Ramadan adjustment", detail: "Post-taraweeh training — time TBD*" },
    {
      label: "Make-up / holidays",
      detail: "Confirm holiday and make-up handling with your coach before enrollment",
    },
  ],
  capacityPaid: 10,
  commercial: centerDcCommercial,
  ...centerDcDerived,
  trialOffer: "Trial details TBD*",
  seasonalNote: {
    title: "Training through Ramadan",
    body: "Post-taraweeh training — time TBD*",
  },
  whatYoullLearn: [
    "Stance, balance and purposeful footwork",
    "Boxing fundamentals and defensive movement",
    "Non-contact drills to practice composure under pressure",
    "Progressive conditioning for strength and endurance",
    "Consistent practice alongside a supportive community",
  ],
  seasonIncluded: seasonIncludedDefault,
  trainingMethod: [
    {
      id: "prepare",
      title: "Prepare",
      summary: "Find your balance with mobility and movement preparation.",
    },
    {
      id: "learn",
      title: "Learn",
      summary: "Develop your stance, footwork and technique through guided practice.",
    },
    {
      id: "apply",
      title: "Apply",
      summary: "Put your technique into practice with coached drills and mittwork.",
    },
    {
      id: "condition",
      title: "Condition",
      summary: "Build the endurance to stay composed as rounds become more challenging.",
    },
  ],
  registerHref: "",
  ctaLabel: "Book your free trial",
  pricingDisclaimer: "*Pricing, schedule and venue pending approval.",
};

export const allPrograms = [fightWithin, openFloor, footworkLab] as const;

export const programsByClubSlug: Record<string, readonly ProgramOffer[]> = {
  dah: allPrograms,
  centerdc: [centerDcFightWithin],
};

export function programsForClub(slug: string): ProgramOffer[] {
  const list = programsByClubSlug[slug] ?? allPrograms;
  return list.map((program) => ({ ...program }));
}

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
