import { RevealText, SectionLabel } from "../components/RevealText";

export function Coach() {
  return (
    <section
      id="coach"
      className="bg-ink px-[var(--spacing-gutter)] py-[var(--spacing-section)] text-cream"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="04" title="Your coach" tone="orange" />

        <div
          className="mt-6 flex aspect-[4/5] w-full items-center justify-center border border-line-light bg-[#1a1a1a] text-center"
          role="img"
          aria-label="Future authentic coaching photography placeholder"
        >
          <div>
            <p className="text-2xl opacity-40" aria-hidden>
              ◻
            </p>
            <p className="mt-2 max-w-[18ch] text-xs uppercase tracking-[0.14em] text-cream/40">
              Future authentic coaching photography
            </p>
          </div>
        </div>

        <RevealText
          as="h2"
          className="mt-8 text-[clamp(2rem,9vw,3rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.02em]"
          lines={["Coach", "Khalifah."]}
          stagger={0.1}
        />

        <p className="mt-5 max-w-[34ch] text-[0.95rem] leading-relaxed text-cream/80">
          I believe in meeting you where you are, giving you the guidance you
          need and challenging you to go further.
        </p>

        <p className="mt-8 text-xs uppercase tracking-[0.12em] text-cream/45">
          Boxing coach · Years of coaching experience
        </p>
      </div>
    </section>
  );
}
