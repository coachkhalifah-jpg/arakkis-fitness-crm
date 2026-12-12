import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/**
 * For community organizations — human, partnership-oriented copy + CTA.
 */
export function HomeCommunity() {
  return (
    <section
      id={home.community.id}
      className="home-panel home-panel--bone home-community-copy"
      aria-label="For organizations"
    >
      <div className="home-stack">
        <p className="home-stack__kicker">{home.community.sectionLabel}</p>
        <div className="home-stack__row">
          <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
            {home.community.headline}
          </CodegridSlide>
        </div>
        {home.community.paragraphs.map((paragraph) => (
          <div key={paragraph} className="home-stack__row home-stack__row--copy">
            <CodegridSlide
              as="p"
              className="home-stack__copy home-community-copy__body"
              start="top 90%"
            >
              {paragraph}
            </CodegridSlide>
          </div>
        ))}
        <a href={home.community.ctaHref} className="home-community-copy__cta">
          {home.community.ctaLabel}
        </a>
      </div>
    </section>
  );
}
