import { home } from "../data/home";
import { navigate } from "../lib/usePathname";

type Props = {
  solid?: boolean;
};

export function ParentNav({ solid = true }: Props) {
  const mark = solid ? "text-ink" : "text-cream";
  const action = solid ? "text-ink hover:text-orange" : "text-cream hover:text-orange";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b ${
        solid ? "border-line bg-cream/95 backdrop-blur-sm" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 w-full items-center justify-between gap-3 px-[var(--spacing-gutter)]">
        <a
          href="/"
          className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${mark}`}
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
        >
          {home.nav.mark}
        </a>
        <div className="flex items-center gap-5">
          <a
            href={home.nav.programsHref}
            className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${action}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(home.nav.programsHref);
            }}
          >
            {home.nav.programsLabel}
          </a>
          <a
            href={home.nav.clubsHref}
            className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${action}`}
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
