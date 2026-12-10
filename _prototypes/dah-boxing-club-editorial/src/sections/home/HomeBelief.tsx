import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** Philosophy stack — CG-ABOUT-STACK + LB-SLIDE (no DAH culture values). */
export function HomeBelief() {
  return (
    <section id="approach" className="codegrid-about bg-ink text-cream" aria-label="Approach">
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <div className="codegrid-about__rows mt-2">
          <div className="codegrid-about__row">
            <div className="codegrid-about__col">
              <CodegridSlide
                as="h2"
                className="codegrid-about__display codegrid-about__display--wrap text-cream"
                start="top 88%"
              >
                {home.belief.headline}
              </CodegridSlide>
            </div>
          </div>
          {home.belief.lines.map((line) => (
            <div key={line} className="codegrid-about__row codegrid-about__row--copy">
              <div className="codegrid-about__col codegrid-about__col--copy">
                <CodegridSlide
                  as="p"
                  className="codegrid-about__copy codegrid-about__copy--cream"
                  start="top 90%"
                >
                  {line}
                </CodegridSlide>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
