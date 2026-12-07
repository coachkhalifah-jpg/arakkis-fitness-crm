import { RevealText, SectionLabel } from "../components/RevealText";

const facts = [
  { label: "Who", value: "Adult men" },
  { label: "When", value: "Thursdays · 6:20 PM" },
  { label: "Experience", value: "All levels" },
  { label: "Price", value: "$69 × 3 payments*" },
];

export function Program() {
  return (
    <section id="program" className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream">
      <div className="mx-auto max-w-lg">
        <SectionLabel index="01" title="Current program" tone="orange" />

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.4rem,11vw,3.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]"
          lines={["The fight", "within."]}
          stagger={0.12}
        />

        <p className="mt-6 max-w-[36ch] text-[0.95rem] leading-relaxed text-cream/80">
          A 12-week boxing and physical conditioning program for brothers looking
          to become stronger, more skilled and more disciplined.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-0 border-t border-line-light">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="border-b border-line-light py-4"
            >
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-cream/45">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-cream">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <a
          href="#book"
          className="mt-8 flex h-14 w-full items-center justify-center bg-orange text-sm font-bold uppercase tracking-[0.12em] text-ink"
        >
          Book two free classes ↗
        </a>

        <p className="mt-4 text-[0.7rem] leading-relaxed text-cream/50">
          Adjusted training schedule during Ramadan. *Illustrative price pending
          confirmation.
        </p>
      </div>
    </section>
  );
}
