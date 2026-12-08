import { Accordion } from "../components/Accordion";
import { RevealText, SectionLabel } from "../components/RevealText";
import { faqs } from "../data/faqs";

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
          <Accordion
            items={faqs.map(({ question, answer }) => ({ question, answer }))}
            tone="ink"
          />
        </div>
      </div>
    </section>
  );
}
