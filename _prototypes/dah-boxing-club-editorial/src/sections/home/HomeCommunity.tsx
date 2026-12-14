import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/**
 * For community organizations — human, partnership-oriented copy + CTA.
 * Desktop: type lockup (headline beside body). Mobile: stacked.
 */
export function HomeCommunity() {
  return (
    <section
      id={home.community.id}
      className="home-panel home-panel--bone home-community-copy home-community-copy--lockup"
      aria-label="For organizations"
    >
      <div className="home-community-copy__lockup">
        <div className="home-community-copy__lead">
          <p className="home-stack__kicker">{home.community.sectionLabel}</p>
          <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
            {home.community.headline}
          </CodegridSlide>
        </div>

        <div className="home-community-copy__rail">
          {home.community.paragraphs.map((paragraph) => (
            <CodegridSlide
              key={paragraph}
              as="p"
              className="home-stack__copy home-community-copy__body"
              start="top 90%"
            >
              {paragraph}
            </CodegridSlide>
          ))}
          <a href={home.community.ctaHref} className="home-community-copy__cta">
            {home.community.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
