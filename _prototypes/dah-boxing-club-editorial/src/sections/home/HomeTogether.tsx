import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** Organizations narrative — spruce accent band, no invented partners. */
export function HomeTogether() {
  return (
    <section
      id="organizations"
      className="home-panel home-panel--spruce"
      aria-label="Organizations"
    >
      <div className="home-stack">
        <p className="home-stack__kicker">Organizations</p>
        <div className="home-stack__row">
          <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
            {home.together.headline}
          </CodegridSlide>
        </div>
        <div className="home-stack__row home-stack__row--copy">
          <CodegridSlide as="p" className="home-stack__copy" start="top 88%">
            {home.together.body}
          </CodegridSlide>
        </div>
      </div>
    </section>
  );
}
