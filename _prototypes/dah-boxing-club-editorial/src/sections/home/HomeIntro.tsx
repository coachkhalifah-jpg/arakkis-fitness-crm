import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";

/**
 * HOME-02 — The coach (draft v2).
 * Lemon Bureau studio "about" zigzag: oversized display rows + centered copy columns.
 */
export function HomeIntro() {
  const [first, second] = home.intro.paragraphs;

  return (
    <section
      id={home.intro.id}
      className="home-panel home-panel--bone home-about"
      aria-label="The coach"
    >
      <p className="home-stack__kicker">{home.intro.sectionLabel}</p>

      <div className="home-about__row">
        <div className="home-about__col">
          <CodegridSlide as="h2" className="home-about__display" start="top 88%">
            {home.intro.nameLine}
          </CodegridSlide>
        </div>
      </div>

      <div className="home-about__row home-about__row--split">
        <div className="home-about__col home-about__col--copy">
          <CodegridSlide as="p" className="home-about__copy" start="top 88%">
            {first}
          </CodegridSlide>
        </div>
        <figure className="home-about__media">
          <img
            src={home.intro.portraitSrc}
            alt={home.intro.portraitAlt}
            width={720}
            height={900}
            loading="lazy"
          />
        </figure>
      </div>

      {second ? (
        <div className="home-about__row home-about__row--split home-about__row--reverse">
          <div className="home-about__col home-about__col--copy">
            <CodegridSlide as="p" className="home-about__copy" start="top 90%">
              {second}
            </CodegridSlide>
          </div>
          <div className="home-about__col" aria-hidden>
            <p className="home-about__ghost">Coach</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
