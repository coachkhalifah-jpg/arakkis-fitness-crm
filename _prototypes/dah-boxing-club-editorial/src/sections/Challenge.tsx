import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";
import { club } from "../data/club";

/**
 * Section 04 — progressive challenge + beginner accessibility.
 */
export function Challenge() {
  const { headlineLines, body } = club.challenge;

  return (
    <section id="challenge" className="codegrid-about bg-ink text-cream">
      <div className="codegrid-about__container px-[var(--spacing-gutter)] py-[var(--spacing-section)]">
        <SectionLabel index="04" title="The challenge" tone="cream" />

        <div className="codegrid-about__rows mt-5">
          {headlineLines.map((line) => (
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

          {body.map((paragraph) => (
            <div
              key={paragraph}
              className="codegrid-about__row codegrid-about__row--copy"
            >
              <div className="codegrid-about__col codegrid-about__col--copy">
                <CodegridSlide
                  as="p"
                  className="codegrid-about__copy codegrid-about__copy--cream"
                  scrub={0.5}
                  start="top 95%"
                  end="top 65%"
                  stagger={0.05}
                >
                  {paragraph}
                </CodegridSlide>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
