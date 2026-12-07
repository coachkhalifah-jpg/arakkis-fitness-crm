export type Program = {
  id: string;
  name: string;
  season: string;
  audience: string;
  experience: string;
  duration: string;
  frequency: string;
  schedule: string;
  seasonalScheduleNote?: string;
  capacity: number;
  trialOffer: string;
  pricingInstallments: string;
  pricingTotal: string;
  included: string[];
  focus: string[];
  description: string;
  objectives: string[];
  registerHref: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  scope: "club" | "program";
  programId?: string;
};

export const club = {
  slug: "dah",
  shortName: "DAH",
  name: "DAH Boxing Club",
  organization: "Community Boxing Clubs",
  coach: "Coach Khalifah",
  tagline: "Community boxing. Structured seasons.",
  contactEmail: "coach@example.com",
  contactPhone: "",
  social: {
    instagram: "#",
  },
  accent: "orange" as const,
};

export const fightWithin: Program = {
  id: "the-fight-within",
  name: "The Fight Within",
  season: "Winter 2027",
  audience: "Adult men",
  experience: "Beginner-friendly — accommodating different experience levels",
  duration: "12 weeks",
  frequency: "Once weekly",
  schedule: "Thursday, 6:20–7:20 PM",
  seasonalScheduleNote: "Ramadan: proposed 4:00 AM pre-suhoor training",
  capacity: 10,
  trialOffer: "Two complimentary classes",
  pricingInstallments: "Three installments of $69",
  pricingTotal: "$207",
  included: ["Coached training", "Take-home workouts", "Accountability"],
  focus: [
    "Boxing fundamentals",
    "Defensive movements",
    "Footwork",
    "Conditioning",
  ],
  description:
    "A structured seasonal boxing and conditioning program for adult men who want to train with purpose — whether you are new to boxing or returning to the craft.",
  objectives: [
    "Build boxing fundamentals with progressive coaching",
    "Improve movement, conditioning, and defensive awareness",
    "Establish discipline through weekly accountability",
    "Train in a respectful, supportive community environment",
  ],
  // Prototype destination — existing Arakkis registration pattern
  registerHref: "/register/the-fight-within-trial",
};

/** Second program for multi-program variant demonstration only */
export const openSparringDemo: Program = {
  id: "open-floor-conditioning",
  name: "Open Floor Conditioning",
  season: "Winter 2027",
  audience: "Adult men",
  experience: "All levels — prior Fight Within preferred, not required",
  duration: "8 weeks",
  frequency: "Once weekly",
  schedule: "Saturday, 9:00–10:00 AM",
  capacity: 12,
  trialOffer: "One complimentary class",
  pricingInstallments: "Two installments of $79",
  pricingTotal: "$158",
  included: ["Coached conditioning", "Footwork circuits", "Accountability"],
  focus: ["Conditioning", "Footwork", "Mobility"],
  description:
    "Demonstrates the multi-program directory. A shorter conditioning-focused track that can run alongside a flagship seasonal program.",
  objectives: [
    "Raise work capacity and movement quality",
    "Reinforce footwork under fatigue",
    "Stay connected to the club between seasons",
  ],
  registerHref: "/register/open-floor-conditioning-trial",
};

export const faqs: FaqItem[] = [
  {
    id: "experience",
    question: "Do I need boxing experience?",
    answer:
      "No. The Fight Within is beginner-friendly and designed to meet you where you are. We progress techniques together over the season.",
    scope: "program",
    programId: "the-fight-within",
  },
  {
    id: "fitness",
    question: "What if I am not in great shape yet?",
    answer:
      "Start where you are. Sessions are coached so intensity can scale. Showing up consistently matters more than arriving already conditioned.",
    scope: "club",
  },
  {
    id: "equipment",
    question: "What should I bring?",
    answer:
      "Comfortable training clothes, water, and hand wraps if you have them. We will confirm glove and gear guidance before your first session.",
    scope: "club",
  },
  {
    id: "contact",
    question: "Is there sparring or physical contact?",
    answer:
      "Foundational work emphasizes technique, defense, footwork, and conditioning. Any contact work is introduced carefully and with consent — never as a surprise.",
    scope: "club",
  },
  {
    id: "missed",
    question: "What if I miss a class?",
    answer:
      "Life happens. Reach out to the coach so we can keep you on track with take-home work and help you rejoin the seasonal progression.",
    scope: "club",
  },
  {
    id: "commitment",
    question: "Am I committing for the full season?",
    answer:
      "Paid enrollment is seasonal. Start with the complimentary trial classes to experience the training environment before deciding.",
    scope: "program",
    programId: "the-fight-within",
  },
  {
    id: "late",
    question: "Can I join after the season starts?",
    answer:
      "Late enrollment depends on remaining capacity and how far the curriculum has progressed. Contact the coach to check availability.",
    scope: "program",
    programId: "the-fight-within",
  },
  {
    id: "payment",
    question: "How does payment work?",
    answer:
      "Illustrative pricing for The Fight Within is three installments of $69 ($207 total). Final payment mechanics follow the club’s registration flow in Arakkis.",
    scope: "program",
    programId: "the-fight-within",
  },
  {
    id: "reach",
    question: "How do I contact Coach Khalifah?",
    answer:
      "Use the contact details in the footer or the Contact link in navigation. For program questions, booking a trial is often the fastest next step.",
    scope: "club",
  },
];
