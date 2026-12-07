import { useEffect, useState } from "react";

const menuLinks = [
  { n: "01", href: "#top", label: "home" },
  { n: "02", href: "#programs", label: "programs" },
  { n: "03", href: "#purpose", label: "purpose" },
  { n: "04", href: "#culture", label: "culture" },
  { n: "05", href: "#coach", label: "coach" },
  { n: "06", href: "#seasons", label: "seasons" },
  { n: "07", href: "#faq", label: "questions" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > Math.round(window.innerHeight * 1.85));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  const mark = solid ? "text-ink" : "text-cream";
  const action = solid ? "text-ink" : "text-cream";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "border-b border-line bg-cream/95 backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-[var(--spacing-gutter)]">
          <a
            href="#top"
            className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors ${mark}`}
            onClick={() => setOpen(false)}
          >
            DAH / Boxing Club
          </a>
          <div className="flex items-center gap-5">
            <a
              href="#programs"
              className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors ${action}`}
              onClick={() => setOpen(false)}
            >
              Programs
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={`text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors ${action}`}
              onClick={() => setOpen((v) => !v)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav
          className="fixed inset-0 z-[60] flex flex-col bg-menu px-[var(--spacing-gutter)] pt-6 pb-8 text-ink"
          aria-label="Primary"
        >
          <div className="flex items-start justify-between">
            <p className="text-[clamp(2.5rem,12vw,4rem)] font-semibold leading-none tracking-tight">
              Menu
            </p>
            <button
              type="button"
              aria-label="Close menu"
              className="mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-ink/25 text-lg"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <ul className="mt-8 flex-1 border-t border-ink/15">
            {menuLinks.map((link) => (
              <li key={link.href} className="border-b border-ink/15">
                <a
                  href={link.href}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 py-4"
                  onClick={() => setOpen(false)}
                >
                  <span className="text-sm font-medium text-ink/45">{link.n}</span>
                  <span className="text-[1.35rem] font-semibold lowercase tracking-tight">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm font-medium text-ink">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-ink align-middle" />
            Falls Church, VA
          </p>
          <p className="mt-4 text-center text-xs text-ink/45">
            © DAH Boxing Club
          </p>
        </nav>
      )}
    </>
  );
}
