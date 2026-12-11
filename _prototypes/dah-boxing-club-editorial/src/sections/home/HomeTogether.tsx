import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/**
 * HOME-04 — The community (draft v2).
 * LB about-row rhythm + motion headline band; orgs as open strip (no card).
 */
export function HomeTogether() {
  const [first, second] = home.community.paragraphs;

  return (
    <section
      id={home.community.id}
      className="home-panel home-panel--bone home-about home-community"
      aria-label="The community"
    >
      <p className="home-stack__kicker">{home.community.sectionLabel}</p>

      <div className="home-about__row">
        <div className="home-about__col">
          <div aria-label="Stronger, together.">
            <CodegridSlide
              as="h2"
              className="home-about__display home-about__display--lead"
              start="top 88%"
            >
              {home.community.headlineLead}
            </CodegridSlide>
          </div>
        </div>
      </div>

      <div className="home-about__row home-about__row--split">
        <div className="home-about__col home-about__col--copy">
          <CodegridSlide as="p" className="home-about__copy" start="top 90%">
            {first}
          </CodegridSlide>
        </div>
        <div className="home-about__col">
          <CodegridSlide
            as="p"
            className="home-about__display home-about__display--resolve"
            start="top 90%"
          >
            {home.community.headlineResolve}
          </CodegridSlide>
        </div>
      </div>

      {second ? (
        <div className="home-about__row home-about__row--split">
          <div className="home-about__col" aria-hidden>
            <p className="home-about__ghost">Clubs</p>
          </div>
          <div className="home-about__col home-about__col--copy">
            <CodegridSlide as="p" className="home-about__copy" start="top 90%">
              {second}
            </CodegridSlide>
          </div>
        </div>
      ) : null}

      <div className="home-motion-band" aria-hidden>
        <CodegridSlide as="p" className="home-motion-band__type" start="top 92%">
          Stronger, together.
        </CodegridSlide>
      </div>

      <aside id={home.organizations.id} className="home-orgs-strip" aria-label="For organizations">
        <p className="home-orgs-strip__eyebrow">{home.organizations.eyebrow}</p>
        <div className="home-orgs-strip__grid">
          <CodegridSlide as="h3" className="home-orgs-strip__headline" start="top 92%">
            {home.organizations.headline}
          </CodegridSlide>
          <div className="home-orgs-strip__copy">
            {home.organizations.paragraphs.map((paragraph) => (
              <CodegridSlide key={paragraph} as="p" className="home-about__copy" start="top 94%">
                {paragraph}
              </CodegridSlide>
            ))}
            <a href={home.organizations.ctaHref} className="home-orgs-strip__cta">
              {home.organizations.ctaLabel}
            </a>
          </div>
        </div>
      </aside>
    </section>
  );
}
