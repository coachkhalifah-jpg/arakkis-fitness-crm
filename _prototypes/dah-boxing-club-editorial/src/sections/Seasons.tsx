import { RevealText, SectionLabel } from "../components/RevealText";

export function Seasons() {
  return (
    <section
      id="seasons"
      className="bg-cream px-[var(--spacing-gutter)] pb-[var(--spacing-section)] pt-4"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="06" title="Our seasons" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(1.9rem,8.5vw,2.85rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] text-ink"
          lines={[
            "Different seasons.",
            "Different challenges.",
            "One community.",
          ]}
          stagger={0.1}
        />
        <p className="mt-6 max-w-[36ch] text-[0.95rem] leading-relaxed text-muted">
          Structured training programs that change with the season — same
          community, new focus.
        </p>
      </div>
    </section>
  );
}
