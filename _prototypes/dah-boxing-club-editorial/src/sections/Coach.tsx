import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/** Section 05 — stacked Coach / Khalifah with room for portrait on the same line. */
export function Coach() {
  return (
    <section id="coach" className="codegrid-coach bg-cream text-ink">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="05" title="Your coach" />

        <div className="codegrid-coach__wrap mt-8">
          <div className="codegrid-coach__band">
            <div className="codegrid-coach__names">
              <CodegridSlide as="h2" className="codegrid-coach__title">
                Coach
              </CodegridSlide>
              <CodegridSlide as="h2" className="codegrid-coach__title">
                Khalifah.
              </CodegridSlide>
            </div>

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

          <CodegridSlide as="p" className="codegrid-coach__copy">
            Meeting you where you are. Challenging you to go further.
          </CodegridSlide>

          <p className="codegrid-coach__meta">
            Boxing coach &amp; personal trainer
          </p>
        </div>
      </div>
    </section>
  );
}
