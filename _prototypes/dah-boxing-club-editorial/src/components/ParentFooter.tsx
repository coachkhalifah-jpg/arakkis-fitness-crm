import { home } from "../data/home";
import { navigate } from "../lib/usePathname";

/** Shared parent footer for `/` and `/clubs`. Do not use on DAH club page. */
export function ParentFooter() {
  return (
    <footer className="home-footer">
      <a
        href={home.footer.markHref}
        className="home-footer__mark"
        onClick={(e) => {
          e.preventDefault();
          navigate(home.footer.markHref);
        }}
      >
        {home.footer.mark}
      </a>
      <span className="home-footer__links">
        <a href={home.footer.contactHref}>{home.footer.contactLabel}</a>
        <a href={home.footer.legalHref} rel="noopener noreferrer">
          {home.footer.legalLabel}
        </a>
      </span>
    </footer>
  );
}
