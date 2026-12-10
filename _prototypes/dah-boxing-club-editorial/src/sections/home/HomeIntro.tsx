import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** Coach introduction — LB about-stack + slide. */
export function HomeIntro() {
  return (
    <section id="coach" className="home-panel home-panel--bone" aria-label="About Coach Khalifah">
      <div className="home-stack">
        <div className="home-stack__row">
          <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
            {home.intro.nameLine}
          </CodegridSlide>
        </div>
        <div className="home-stack__row home-stack__row--copy">
          <CodegridSlide as="p" className="home-stack__copy" start="top 88%">
            {home.intro.body}
          </CodegridSlide>
        </div>
      </div>
    </section>
  );
}
