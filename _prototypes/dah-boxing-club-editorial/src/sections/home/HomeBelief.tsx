import { CodegridSlide } from "../../components/CodegridSlide";
import { MittInteract } from "../../components/MittInteract";
import { home } from "../../data/home";

/** HOME-03 — The approach + optional mitt interaction. */
export function HomeBelief() {
  return (
    <section id={home.belief.id} className="home-panel home-panel--night" aria-label="The approach">
      <div className="home-belief">
        <div className="home-stack home-stack--belief">
          <p className="home-stack__kicker">{home.belief.sectionLabel}</p>
          <div className="home-stack__row">
            <CodegridSlide
              as="h2"
              className="home-stack__display home-stack__display--belief"
              start="top 88%"
            >
              {home.belief.headline}
            </CodegridSlide>
          </div>
          <div className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy home-belief__copy" start="top 90%">
              {home.belief.body}
            </CodegridSlide>
          </div>
          <div className="home-stack__row">
            <CodegridSlide as="p" className="home-stack__emphasis" start="top 90%">
              {home.belief.emphasis}
            </CodegridSlide>
          </div>
          <div className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy home-belief__copy" start="top 92%">
              {home.belief.closing}
            </CodegridSlide>
          </div>
        </div>

        <MittInteract />
      </div>
    </section>
  );
}
