import { RevealText, SectionLabel } from "../components/RevealText";

export function Purpose() {
  return (
    <section
      id="purpose"
      className="bg-cream px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="02" title="Our purpose" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.6rem,11.5vw,4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em] text-ink"
          lines={["Learn to box.", "Move better.", "Grow stronger."]}
          stagger={0.1}
        />
        <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed text-ink/80">
          We work together to develop our skills, build discipline and hold each
          other accountable.
        </p>
      </div>
    </section>
  );
}
