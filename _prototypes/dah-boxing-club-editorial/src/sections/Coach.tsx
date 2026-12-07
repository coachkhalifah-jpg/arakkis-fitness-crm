import { RevealText, SectionLabel } from "../components/RevealText";

/**
 * Section 05 — Codegrid boutique `.clients` coach block:
 * oversized left-justified name + slide reveal. Portrait below, not squeezing type.
 */
export function Coach() {
  return (
    <section id="coach" className="codegrid-coach bg-cream text-ink">
      <div className="mx-auto max-w-lg px-[var(--spacing-gutter)] md:max-w-5xl md:px-10">
        <SectionLabel index="05" title="Your coach" />

        <div className="codegrid-coach__wrap mt-6">
          <RevealText
            as="h2"
            className="codegrid-coach__title"
            lines={["Coach", "Khalifah."]}
            start="top 70%"
            stagger={0.1}
          />

          <RevealText as="p" className="codegrid-coach__copy" start="top 75%">
            Meeting you where you are. Challenging you to go further.
          </RevealText>

          <p className="codegrid-coach__meta">
            Boxing coach &amp; personal trainer
          </p>

          <div
            className="codegrid-coach__portrait"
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
        </div>
      </div>
    </section>
  );
}
