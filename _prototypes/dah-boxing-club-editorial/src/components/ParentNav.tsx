import { useEffect, useId, useState } from "react";
import { home } from "../data/home";
import { navigate } from "../lib/usePathname";

type Props = {
  overHero?: boolean;
};

/** Shared parent navigation for `/` and `/clubs`. Do not use on DAH club page. */
export function ParentNav({ overHero = false }: Props) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    navigate(href);
  };

  return (
    <header className={`home-nav${overHero ? " home-nav--over-hero" : ""}`}>
      <div className="home-nav__inner">
        <a
          href={home.nav.markHref}
          className="home-nav__mark"
          onClick={(e) => {
            e.preventDefault();
            go(home.nav.markHref);
          }}
        >
          {home.nav.mark}
        </a>

        <div className="home-nav__actions">
          <a
            href={home.nav.clubsHref}
            className="home-nav__link home-nav__link--pill"
            onClick={(e) => {
              e.preventDefault();
              go(home.nav.clubsHref);
            }}
          >
            {home.nav.clubsLabel}
          </a>
          <button
            type="button"
            className="home-nav__menu-btn"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="home-nav__menu-label" aria-hidden>
              Menu
            </span>
            <span className="home-nav__menu-lines" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id={menuId} className={`home-nav__drawer${open ? " is-open" : ""}`} hidden={!open}>
        <nav className="home-nav__drawer-inner" aria-label="Parent">
          <ul className="home-nav__menu">
            {home.nav.menu.map((item) => (
              <li key={item.label + item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="home-nav__utilities">
            {home.nav.utilities.map((item) => (
              <li key={item.label}>
                <a href={item.href} rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
