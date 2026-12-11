import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** HOME-04 — The community + HOME-04B organizations inset. */
export function HomeTogether() {
  return (
    <section
      id={home.community.id}
      className="home-panel home-panel--bone home-community"
      aria-label="The community"
    >
      <div className="home-stack">
        <p className="home-stack__kicker">{home.community.sectionLabel}</p>
        <div className="home-stack__row home-emphasis-pair" aria-label="Stronger, together.">
          <CodegridSlide
            as="h2"
            className="home-stack__display home-emphasis-pair__lead"
            start="top 88%"
          >
            {home.community.headlineLead}
          </CodegridSlide>
          <CodegridSlide as="p" className="home-emphasis-pair__resolve" start="top 90%">
            {home.community.headlineResolve}
          </CodegridSlide>
        </div>
        {home.community.paragraphs.map((paragraph) => (
          <div key={paragraph} className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy" start="top 90%">
              {paragraph}
            </CodegridSlide>
          </div>
        ))}
      </div>

      <aside id={home.organizations.id} className="home-orgs" aria-label="For organizations">
        <p className="home-orgs__eyebrow">{home.organizations.eyebrow}</p>
        <CodegridSlide as="h3" className="home-orgs__headline" start="top 92%">
          {home.organizations.headline}
        </CodegridSlide>
        {home.organizations.paragraphs.map((paragraph) => (
          <CodegridSlide key={paragraph} as="p" className="home-orgs__copy" start="top 94%">
            {paragraph}
          </CodegridSlide>
        ))}
        <a href={home.organizations.ctaHref} className="home-orgs__cta">
          {home.organizations.ctaLabel}
        </a>
      </aside>
    </section>
  );
}
