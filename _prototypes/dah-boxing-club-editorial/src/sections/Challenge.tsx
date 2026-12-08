import { RevealText, SectionLabel } from "../components/RevealText";

export function Challenge() {
  return (
    <section
      id="challenge"
      className="flex min-h-[88svh] items-center bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto w-full max-w-lg">
        <SectionLabel index="04" title="The challenge" tone="cream" />
        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.6rem,11.5vw,4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.03em]"
          lines={["It won't always", "be easy."]}
          stagger={0.1}
        />
        <p className="mt-6 max-w-[34ch] text-[0.95rem] leading-relaxed text-cream/80">
          Keep showing up and putting in the work. Build strength, endurance and
          something more important.
        </p>
      </div>
    </section>
  );
}
