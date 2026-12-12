import { CodegridSlide } from "../../components/CodegridSlide";
import { SoftWash } from "../../components/SoftWash";
import { home } from "../../data/home";
import { navigate } from "../../lib/usePathname";

/**
 * HOME-05 — Close (draft v2).
 * Accent 12: soft particle wash on the night close surface.
 */
export function HomeClose() {
  return (
    <section
      id={home.close.id}
      className="home-close home-close--draft"
      aria-label="Explore our clubs"
    >
      <SoftWash />
      <p className="home-stack__kicker home-close__kicker">{home.close.sectionLabel}</p>

      <div className="home-close__stage">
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
      </div>

      <div className="home-close__footer">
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
