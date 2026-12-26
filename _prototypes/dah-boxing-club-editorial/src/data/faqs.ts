import {
  formatInstallmentDates,
  formatInstallmentsLabel,
  trialSessionsPhrase,
  type ProgramOffer,
} from "./programs";

export type FaqScope = "shared" | "program" | "seasonal";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  scope: FaqScope;
  /** Prototype / handoff flag — withdrawal copy needs legal approval */
  legalReviewRequired?: boolean;
};

export type FaqContactBlock = {
  title: string;
  body: string;
  actionLabel: string;
  /**
   * Verified destination only. Omit until Product supplies a real channel —
   * never publish placeholder emails (e.g. example.com).
   */
  href?: string;
};

/** Shared objection-handling answers — not program-priced. */
const sharedFaqs: FaqItem[] = [
  {
    id: "experience",
    scope: "shared",
    question: "Do I need boxing experience?",
    answer:
      "No. Whether you've never thrown a punch or have boxed before, you're welcome to join. Our training is structured to help you develop sound fundamentals and progressively refine your technique, regardless of your starting point.",
  },
  {
    id: "fitness",
    scope: "shared",
    question: "Do I need to get in shape before joining?",
    answer:
      "No. That's part of what we're here to work on together. Your coach will help you train at an appropriate level while gradually challenging you as your conditioning and confidence develop.",
  },
  {
    id: "sparring",
    scope: "shared",
    question: "Will I have to fight or spar?",
    answer:
      "No. Our training focuses on boxing technique, defensive movement and physical conditioning through non-contact exercises, structured drills and mittwork. There is no sparring.",
  },
  {
    id: "equipment",
    scope: "shared",
    question: "What equipment do I need?",
    answer:
      "Bring comfortable training clothes, water, boxing gloves, hand wraps and a jump rope. Gloves and wraps are required from your first session, including complimentary trials. Loaner jump ropes are available. If you're unsure what equipment to purchase, contact your coach for guidance.",
  },
  {
    id: "late-join",
    scope: "shared",
    question: "Can I join after the season has started?",
    answer:
      "Yes, subject to availability. Your coach will help you get started, and your season price will be adjusted according to the number of training sessions remaining.",
  },
  {
    id: "missed",
    scope: "shared",
    question: "What if I miss a class?",
    answer:
      "We understand that life doesn't always go according to plan. Let your coach know whenever possible. You'll have access to take-home workouts and boxing technique videos to support your training between sessions. Individual absences do not qualify for refunds or credits.",
  },
  {
    id: "withdraw",
    scope: "shared",
    legalReviewRequired: true,
    question: "What if I need to withdraw?",
    answer:
      "You may withdraw for a full refund before your paid training begins. During the first seven days of paid enrollment, your financial commitment is adjusted according to the sessions already delivered. After this period, the remaining seasonal commitment ordinarily applies. Significant hardship or material program schedule changes may be considered individually. Full details will be provided in the enrollment agreement.",
  },
  {
    id: "nutrition",
    scope: "shared",
    question: "Will I receive nutrition advice?",
    answer:
      "Yes. Throughout the season, you'll receive general nutrition education to help you make informed decisions about fueling your training, supporting recovery and developing healthier habits. Individualized meal plans and nutrition coaching are not included.",
  },
  {
    id: "season-end",
    scope: "shared",
    question: "What happens when the season ends?",
    answer:
      "You'll receive a progress summary reflecting your development throughout the season, along with guidance on what to continue working on. You'll also have the opportunity to explore future seasonal programs and continue training with the community.",
  },
];

function countWord(n: number): string {
  const words = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
  ];
  return words[n] ?? String(n);
}

function paymentAnswer(programs: ProgramOffer[]): string {
  if (programs.length === 1) {
    const program = programs[0];
    const { commercial } = program;
    const dates = formatInstallmentDates(commercial.installmentDates);
    return `Enrollment in ${program.name} covers the complete ${commercial.seasonWeeks}-week season at ${commercial.totalPriceLabel}, payable in ${countWord(commercial.installmentCount)} installments of ${commercial.installmentAmountLabel}. This is a seasonal commitment rather than a monthly membership. Installments are due ${dates}.`;
  }

  const lines = programs.map((program) => {
    const { commercial } = program;
    const dates = formatInstallmentDates(commercial.installmentDates);
    const due = dates ? ` Due ${dates}.` : "";
    return `${program.name}: ${commercial.seasonWeeks}-week season at ${commercial.totalPriceLabel} (${formatInstallmentsLabel(commercial)}).${due}`;
  });

  return `Enrollment is seasonal by program — not a monthly membership. ${lines.join(" ")}`;
}

function trialAnswer(programs: ProgramOffer[]): string {
  if (programs.length === 1) {
    const count = programs[0].commercial.trialSessionCount;
    return `Absolutely. You're welcome to experience ${trialSessionsPhrase(count)} before deciding whether to enroll in the season. Get to know your coach, experience our approach to training and meet the community. There is no obligation to join.`;
  }

  const offers = programs
    .map(
      (program) =>
        `${program.name} includes ${trialSessionsPhrase(program.commercial.trialSessionCount)}`,
    )
    .join("; ");

  return `Absolutely. Complimentary trials are offered by program — ${offers}. Get to know your coach, experience our approach to training and meet the community. There is no obligation to join.`;
}

function ramadanAnswer(programs: ProgramOffer[]): FaqItem | null {
  const withRamadan = programs.filter((p) => p.commercial.ramadanTraining);
  if (withRamadan.length === 0) return null;

  if (withRamadan.length === 1) {
    const ramadan = withRamadan[0].commercial.ramadanTraining!;
    return {
      id: "ramadan",
      scope: "seasonal",
      question: "Will training continue during Ramadan?",
      answer: `Yes. We plan to continue training during Ramadan with an adjusted ${ramadan.windowLabel} schedule from ${ramadan.scheduleLabel}. Confirmed dates and any further adjustments will be communicated to participants.`,
    };
  }

  const detail = withRamadan
    .map((p) => {
      const ramadan = p.commercial.ramadanTraining!;
      return `${p.name}: ${ramadan.windowLabel} ${ramadan.scheduleLabel}`;
    })
    .join("; ");

  return {
    id: "ramadan",
    scope: "seasonal",
    question: "Will training continue during Ramadan?",
    answer: `Yes. Programs with Ramadan adjustments plan to continue training on an adjusted schedule (${detail}). Confirmed dates and any further adjustments will be communicated to participants.`,
  };
}

/**
 * Ordered FAQ for the active program set.
 * Shared policies stay static; commercial / trial / Ramadan answers derive from program config.
 */
export function faqsForPrograms(
  programs: ProgramOffer[],
  answerOverrides?: Partial<Record<"trial" | "payment" | "ramadan", string>>,
): FaqItem[] {
  const byId = new Map(sharedFaqs.map((item) => [item.id, item]));

  const orderedIds = [
    "experience",
    "fitness",
    "sparring",
    "trial",
    "equipment",
    "late-join",
    "payment",
    "missed",
    "withdraw",
    "ramadan",
    "nutrition",
    "season-end",
  ] as const;

  const programItems: Record<string, FaqItem> = {
    trial: {
      id: "trial",
      scope: "program",
      question: "Can I try a class before committing?",
      answer: answerOverrides?.trial ?? trialAnswer(programs),
    },
    payment: {
      id: "payment",
      scope: "program",
      question: "How does payment work?",
      answer: answerOverrides?.payment ?? paymentAnswer(programs),
    },
  };

  const ramadan = answerOverrides?.ramadan
    ? {
        id: "ramadan",
        scope: "seasonal" as const,
        question: "Will training continue during Ramadan?",
        answer: answerOverrides.ramadan,
      }
    : ramadanAnswer(programs);
  const items: FaqItem[] = [];

  for (const id of orderedIds) {
    if (id === "ramadan") {
      if (ramadan) items.push(ramadan);
      continue;
    }
    if (id === "trial" || id === "payment") {
      items.push(programItems[id]);
      continue;
    }
    const shared = byId.get(id);
    if (shared) items.push(shared);
  }

  return items;
}

/**
 * Contact CTA for FAQ footer. Returns no href for placeholder / unverified destinations.
 */
export function faqContactBlock(options?: { contactHref?: string }): FaqContactBlock {
  const raw = options?.contactHref?.trim();
  const verified =
    raw && !/example\.com/i.test(raw) && !/placeholder/i.test(raw) && raw !== "#" ? raw : undefined;

  return {
    title: "Still have questions?",
    body: "Whether it's about training, equipment or finding the right program, you're welcome to reach out.",
    actionLabel: "Contact your coach",
    href: verified,
  };
}
