import { home } from "../data/home";
import { navigate } from "../lib/usePathname";

type Props = {
  overHero?: boolean;
};

export function ParentNav({ overHero = false }: Props) {
  return (
    <header className={`home-nav${overHero ? " home-nav--over-hero" : ""}`}>
      <div className="home-nav__inner">
        <a
          href="/"
          className="home-nav__mark"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          {home.nav.mark}
        </a>
        <div className="home-nav__actions">
          <a
            href={home.nav.programsHref}
            className="home-nav__link"
            onClick={(e) => {
              e.preventDefault();
              navigate(home.nav.programsHref);
            }}
          >
            {home.nav.programsLabel}
          </a>
          <a
            href={home.nav.clubsHref}
            className="home-nav__link"
            onClick={(e) => {
              e.preventDefault();
              navigate(home.nav.clubsHref);
            }}
          >
            {home.nav.clubsLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
