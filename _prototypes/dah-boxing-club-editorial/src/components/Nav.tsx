import { useEffect, useState } from "react";

const links = [
  { href: "#program", label: "Program" },
  { href: "#train", label: "Train" },
  { href: "#season", label: "Season" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Book" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Stay transparent through the pinned hero reveal (~2svh of scroll)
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
  const inkOnLight = solid;
  const mark = inkOnLight ? "text-ink" : "text-cream";
  const bar = inkOnLight ? "bg-ink" : "bg-cream";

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
            className={`text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors ${mark}`}
            onClick={() => setOpen(false)}
          >
            Coach Khalifah
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full transition-transform ${bar} ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full transition-transform ${bar} ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <nav
          className="fixed inset-0 z-40 flex flex-col justify-end bg-cream px-[var(--spacing-gutter)] pb-10 pt-20"
          aria-label="Primary"
        >
          <ul className="space-y-1 border-t border-line">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  className="block py-5 text-2xl font-extrabold uppercase tracking-tight text-ink"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#book"
            className="mt-8 flex h-14 items-center justify-center bg-orange text-sm font-bold uppercase tracking-[0.12em] text-ink"
            onClick={() => setOpen(false)}
          >
            Book two free classes ↗
          </a>
        </nav>
      )}
    </>
  );
}
