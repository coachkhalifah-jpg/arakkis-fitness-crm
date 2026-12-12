import { CodegridSlide } from "../../components/CodegridSlide";
import { clubsPage } from "../../data/clubsIndex";

/** CLUBS-03 — organizational invitation. */
export function ClubsEstablish() {
  return (
    <section
      id={clubsPage.establish.id}
      className="home-panel home-panel--bone clubs-establish"
      aria-label="For organizations"
    >
      <div className="home-stack">
        <p className="home-stack__kicker">{clubsPage.establish.sectionLabel}</p>
        <div className="home-stack__row">
          <div className="clubs-establish__headline">
            {clubsPage.establish.headlineLines.map((line) => (
              <CodegridSlide key={line} as="h2" className="home-stack__display" start="top 90%">
                {line}
              </CodegridSlide>
            ))}
          </div>
        </div>
        {clubsPage.establish.paragraphs.map((paragraph) => (
          <div key={paragraph} className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy" start="top 92%">
              {paragraph}
            </CodegridSlide>
          </div>
        ))}
        <a href={clubsPage.establish.ctaHref} className="home-orgs__cta clubs-establish__cta">
          {clubsPage.establish.ctaLabel}
        </a>
      </div>
    </section>
  );
}
