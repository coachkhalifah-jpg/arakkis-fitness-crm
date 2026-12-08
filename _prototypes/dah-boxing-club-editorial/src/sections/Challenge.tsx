import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";

/**
 * Section 04 — same reveal model as 03 (scrubbed pull-up, no competing pin).
 */
export function Challenge() {
  return (
    <section id="challenge" className="codegrid-about bg-ink text-cream">
      <div className="codegrid-about__container px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
        <SectionLabel index="04" title="The challenge" tone="cream" />

        <div className="codegrid-about__rows mt-5">
          {(["It won't always", "be easy."] as const).map((line) => (
            <div key={line} className="codegrid-about__row">
              <div className="codegrid-about__col">
                <CodegridSlide
                  as="h2"
                  className="codegrid-about__display codegrid-about__display--challenge"
                  scrub={0.5}
                  start="top 95%"
                  end="top 55%"
                >
                  {line}
                </CodegridSlide>
              </div>
            </div>
          ))}

          <div className="codegrid-about__row codegrid-about__row--copy">
            <div className="codegrid-about__col codegrid-about__col--copy">
              <CodegridSlide
                as="p"
                className="codegrid-about__copy codegrid-about__copy--cream"
                scrub={0.5}
                start="top 95%"
                end="top 65%"
                stagger={0.05}
              >
                Keep showing up and putting in the work. Build strength,
                endurance and something more important.
              </CodegridSlide>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
