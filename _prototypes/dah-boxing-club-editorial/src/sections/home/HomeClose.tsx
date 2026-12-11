import { CodegridSlide } from "../../components/CodegridSlide";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

/** HOME-05 — Close. Primary CTA → /clubs. */
export function HomeClose() {
  return (
    <section
      id={home.close.id}
      className="home-close"
      aria-label="Explore our clubs"
    >
      <div className="home-close__inner">
        <p className="home-stack__kicker home-close__kicker">{home.close.sectionLabel}</p>

        <div className="home-close__lines">
          {home.close.lines.map((line) => (
            <CodegridSlide key={line} as="p" className="home-close__display" start="top 90%">
              {line}
            </CodegridSlide>
          ))}
        </div>

        <CodegridSlide as="p" className="home-close__commitment" start="top 92%">
          {home.close.commitment}
        </CodegridSlide>

        <CodegridSlide as="p" className="home-close__invite" start="top 92%">
          {home.close.invite}
        </CodegridSlide>

        <a
          href={home.close.ctaHref}
          className="home-close__cta"
          onClick={(e) => {
            e.preventDefault();
            navigate(home.close.ctaHref);
          }}
        >
          {home.close.ctaLabel}
        </a>
      </div>
    </section>
  );
}
