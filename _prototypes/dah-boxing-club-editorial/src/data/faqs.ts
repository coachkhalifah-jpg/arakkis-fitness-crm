export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** Unresolved policies use explicit prototype placeholders. */
export const faqs: FaqItem[] = [
  {
    id: "experience",
    question: "Do I need boxing experience?",
    answer:
      "No. Seasons are built for beginners and returning athletes. We start with fundamentals and progress together.",
  },
  {
    id: "fitness",
    question: "What if I am not in great shape yet?",
    answer:
      "Start where you are. Sessions are coached so intensity can scale. Showing up consistently matters more than arriving already conditioned.",
  },
  {
    id: "class",
    question: "What happens during a class?",
    answer:
      "A typical session moves through Prepare (warm-up/mobility), Learn (technique/shadowboxing), Apply (drills/mittwork), and Condition — coached the whole way.",
  },
  {
    id: "equipment",
    question: "What equipment do I need?",
    answer:
      "Comfortable athletic wear and water to start. Hand wraps and gloves guidance will be shared as training progresses.",
  },
  {
    id: "contact-sparring",
    question: "Is there physical contact or sparring?",
    answer:
      "Foundational work emphasizes technique, defense, footwork, and conditioning. Any contact work is introduced carefully and with consent — never as a surprise.",
  },
  {
    id: "trial",
    question: "How do complimentary trials work?",
    answer:
      "Each program states its trial offer above the registration CTA. Book the free trial for that program to experience training before paid enrollment.",
  },
  {
    id: "missed",
    question: "What if I miss a class?",
    answer:
      "Life happens. Reach out to the coach so we can keep you on track with take-home work. Full make-up policy: placeholder pending club confirmation.",
  },
  {
    id: "late",
    question: "Can I join after the season starts?",
    answer:
      "Late enrollment depends on remaining capacity and how far the curriculum has progressed. Contact the coach to check availability.",
  },
  {
    id: "payment",
    question: "How do payment and seasonal commitment work?",
    answer:
      "Paid enrollment is seasonal, with installment structure shown on each program. Final payment mechanics follow the club’s Arakkis registration flow. Figures in this prototype are illustrative until approved.",
  },
  {
    id: "contact",
    question: "How do I contact the coach?",
    answer:
      "Use the Contact link in the menu or footer (mailto: coach@example.com in this prototype). For program questions, booking a trial is often the fastest next step.",
  },
];
