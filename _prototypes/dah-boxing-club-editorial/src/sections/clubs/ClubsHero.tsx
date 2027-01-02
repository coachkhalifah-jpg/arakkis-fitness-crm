import { CodegridSlide } from "../../components/CodegridSlide";
import { clubsPage } from "../../data/clubsIndex";

/** CLUBS-01 — compact editorial introduction. */
export function ClubsHero() {
  return (
    <section
      id={clubsPage.hero.id}
      className="home-panel home-panel--bone clubs-hero"
      aria-label="Boxing clubs"
    >
      <div className="home-stack">
        <p className="home-stack__kicker">{clubsPage.hero.eyebrow}</p>
        <div className="home-stack__row">
          <CodegridSlide
            as="h1"
            className="home-stack__display clubs-hero__display"
            start="top 90%"
          >
            {clubsPage.hero.headline}
          </CodegridSlide>
        </div>
        {clubsPage.hero.paragraphs.map((paragraph) => (
          <div key={paragraph} className="home-stack__row home-stack__row--copy">
            <CodegridSlide as="p" className="home-stack__copy" start="top 92%">
              {paragraph}
            </CodegridSlide>
          </div>
        ))}
      </div>
    </section>
  );
}
