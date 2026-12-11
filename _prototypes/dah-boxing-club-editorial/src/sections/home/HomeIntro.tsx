import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/** HOME-02 — The coach. */
export function HomeIntro() {
  return (
    <section
      id={home.intro.id}
      className="home-panel home-panel--bone home-intro"
      aria-label="The coach"
    >
      <div className="home-intro__grid">
        <div className="home-stack">
          <p className="home-stack__kicker">{home.intro.sectionLabel}</p>
          <div className="home-stack__row">
            <CodegridSlide as="h2" className="home-stack__display" start="top 88%">
              {home.intro.nameLine}
            </CodegridSlide>
          </div>
          {home.intro.paragraphs.map((paragraph) => (
            <div key={paragraph} className="home-stack__row home-stack__row--copy">
              <CodegridSlide as="p" className="home-stack__copy" start="top 88%">
                {paragraph}
              </CodegridSlide>
            </div>
          ))}
        </div>

        <figure className="home-intro__portrait">
          <img
            src={home.intro.portraitSrc}
            alt={home.intro.portraitAlt}
            width={720}
            height={900}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
