import { RevealText, SectionLabel } from "../components/RevealText";

export function Coach() {
  return (
    <section
      id="coach"
      className="bg-cream px-[var(--spacing-gutter)] py-[var(--spacing-section)]"
    >
      <div className="mx-auto max-w-lg">
        <SectionLabel index="05" title="Your coach" />

        <div className="mt-8 flex gap-5">
          <div
            className="flex aspect-[3/4] w-[42%] shrink-0 items-center justify-center bg-cream-deep text-center"
            role="img"
            aria-label="Future portrait placeholder"
          >
            <div>
              <p className="text-xl opacity-35" aria-hidden>
                ◻
              </p>
              <p className="mt-2 px-2 text-[0.65rem] uppercase tracking-[0.12em] text-muted">
                Future portrait
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <RevealText
              as="h2"
              className="text-[clamp(1.6rem,7vw,2.35rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink"
              lines={["Coach", "Khalifah."]}
              stagger={0.08}
            />
            <p className="mt-4 text-sm leading-relaxed text-ink/80">
              Meeting you where you are. Challenging you to go further.
            </p>
            <p className="mt-4 text-xs text-muted">
              Boxing coach &amp; personal trainer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
