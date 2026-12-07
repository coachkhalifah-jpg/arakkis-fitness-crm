import { Accordion } from "../components/Accordion";
import { RevealText, SectionLabel } from "../components/RevealText";

const faqs = [
  {
    question: "Do I need boxing experience?",
    answer:
      "No. The season is built for beginners and returning athletes. We start with fundamentals and progress together.",
  },
  {
    question: "Do I need to get in shape first?",
    answer:
      "No. Conditioning is part of the work. Show up ready to learn — fitness follows consistency.",
  },
  {
    question: "What if I miss a class?",
    answer:
      "Life happens. Stay in touch with Coach Khalifah and use the take-home work to stay on track between sessions.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "Comfortable athletic wear and water to start. Hand wraps and gloves guidance will be shared before training intensifies.",
  },
  {
    question: "Can I join after the season begins?",
    answer:
      "Limited mid-season joins may be possible if a spot opens. Prefer starting in preseason so you build with the group.",
  },
  {
    question: "Is there physical contact?",
    answer:
      "Training emphasizes technique, pads, and conditioning. Contact levels are coached and controlled — never reckless.",
  },
  {
    question: "Is nutrition advice included?",
    answer:
      "Core coaching is boxing and conditioning. Light accountability around habits may come up; clinical nutrition is out of scope.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-cream px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="08" title="Before you begin" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.2rem,10vw,3.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink"
          lines={["Your questions."]}
        />

        <div className="mt-8">
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
