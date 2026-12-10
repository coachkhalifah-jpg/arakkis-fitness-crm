import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** Philosophy — dark panel + LB-SLIDE stack (no DAH culture values). */
export function HomeBelief() {
  return (
    <section id="approach" className="home-panel home-panel--night" aria-label="Approach">
      <div className="home-stack">
        <p className="home-stack__kicker">Approach</p>
        <div className="home-stack__row">
          <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
            {home.belief.headline}
          </CodegridSlide>
        </div>
        {home.belief.lines.map((line) => (
          <div key={line} className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy" start="top 90%">
              {line}
            </CodegridSlide>
          </div>
        ))}
      </div>
    </section>
  );
}
