import { Accordion } from "../components/Accordion";
import { RevealText, SectionLabel } from "../components/RevealText";

const faqs = [
  {
    question: "Do I need boxing experience?",
    answer:
      "No. The season is built for beginners and returning athletes. We start with fundamentals and progress together.",
  },
  {
    question: "What is a boxing season?",
    answer:
      "A focused training block — typically around 12 weeks — with a clear start, shared rhythm, and a defined completion.",
  },
  {
    question: "Can I join after the season begins?",
    answer:
      "Limited mid-season joins may be possible if a spot opens. Prefer starting with the group so you build together.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "Comfortable athletic wear and water to start. Hand wraps and gloves guidance will be shared as training progresses.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="07" title="Before you begin" tone="cream" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.75rem,12vw,4.25rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
          lines={["Your questions."]}
        />
        <div className="mt-8">
          <Accordion items={faqs} tone="ink" />
        </div>
      </div>
    </section>
  );
}
