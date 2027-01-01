import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { navGroupsForClub } from "../data/nav";
import { useClub } from "../lib/clubContext";
import { navigate } from "../lib/usePathname";

/** Closest free GSAP stand-in for Zajno --o6 (.19,1,.22,1) */
const O6 = "expo.out";

export function Nav() {
  const club = useClub();
  const navGroups = navGroupsForClub(club);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [rendered, setRendered] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const panelRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLParagraphElement | null>(null);
  const closeWrapRef = useRef<HTMLButtonElement | null>(null);
  const closeRingRef = useRef<SVGCircleElement | null>(null);
  const rowsRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const openRef = useRef(false);
  const navTimerRef = useRef<number | null>(null);
  const titleId = useId();

  const clearPendingNavigation = () => {
    if (navTimerRef.current === null) return;
    window.clearTimeout(navTimerRef.current);
    navTimerRef.current = null;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.round(window.innerHeight * 1.85));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sync = () =>
      setHeroRevealed(
        Boolean(document.querySelector(".club-page--accent-yellow.hero-art-revealed")),
      );
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("hero-reveal", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("hero-reveal", sync);
    };
  }, []);

  useEffect(() => () => clearPendingNavigation(), []);

  useEffect(() => {
    openRef.current = open;
    document.body.classList.toggle("no-scroll", open);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.classList.remove("no-scroll");
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bg = bgRef.current;
    const title = titleRef.current;
    const closeBtn = closeWrapRef.current;
    const rowTexts = rowsRef.current?.querySelectorAll<HTMLElement>(".menu-row-text") ?? [];
    const rules = rowsRef.current?.querySelectorAll<HTMLElement>(".menu-rule") ?? [];
    const footer = footerRef.current;

    const finish = () => {
      setOpen(false);
      setRendered(false);
      panelRef.current?.setAttribute("data-open", "false");
      menuBtnRef.current?.focus();
    };

    if (reduce || !bg) {
      finish();
      return;
    }

    tlRef.current?.kill();
    const tl = gsap.timeline({
      defaults: { ease: "power2.in" },
      onComplete: finish,
    });
    tlRef.current = tl;

    tl.to(
      [title, footer, ...rowTexts],
      {
        yPercent: 110,
        duration: 0.35,
        stagger: 0.015,
      },
      0,
    )
      .to(rules, { xPercent: -110, duration: 0.35, stagger: 0.015 }, 0)
      .to(closeBtn, { opacity: 0, duration: 0.25 }, 0)
      .to(bg, { opacity: 0, duration: 0.4 }, 0.05);
  };

  const playOpen = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panel = panelRef.current;
    const bg = bgRef.current;
    const title = titleRef.current;
    const closeBtn = closeWrapRef.current;
    const ring = closeRingRef.current;
    const rowTexts = rowsRef.current?.querySelectorAll<HTMLElement>(".menu-row-text") ?? [];
    const rules = rowsRef.current?.querySelectorAll<HTMLElement>(".menu-rule") ?? [];
    const footer = footerRef.current;
    if (!panel || !bg) return;

    tlRef.current?.kill();

    if (reduce) {
      gsap.set(bg, { opacity: 1 });
      gsap.set([title, footer, ...rowTexts], { yPercent: 0, opacity: 1 });
      gsap.set(rules, { xPercent: 0 });
      gsap.set(closeBtn, { opacity: 1 });
      if (ring) gsap.set(ring, { strokeDashoffset: 0 });
      panel.setAttribute("data-open", "true");
      closeBtn?.focus();
      return;
    }

    const circumference = 2 * Math.PI * 18;

    gsap.set(bg, { opacity: 0 });
    gsap.set([title, footer, ...rowTexts], { yPercent: 110 });
    gsap.set(rules, { xPercent: -110 });
    gsap.set(closeBtn, { opacity: 0 });
    if (ring) {
      gsap.set(ring, {
        strokeDasharray: circumference,
        strokeDashoffset: circumference,
      });
    }

    const tl = gsap.timeline({
      defaults: { ease: O6 },
      onComplete: () => closeBtn?.focus(),
    });
    tlRef.current = tl;

    tl.to(bg, { opacity: 1, duration: 0.3 }, 0)
      .to(title, { yPercent: 0, duration: 1.2 }, 0.05)
      .to(rowTexts, { yPercent: 0, duration: 1.2, stagger: 0.025 }, 0.08)
      .to(rules, { xPercent: 0, duration: 1.2, stagger: 0.025 }, 0.08)
      .to(footer, { yPercent: 0, duration: 1.2 }, 0.2)
      .to(closeBtn, { opacity: 1, duration: 0.3 }, 0.15);

    if (ring) {
      tl.to(ring, { strokeDashoffset: 0, duration: 2, ease: O6 }, 0.15);
    }

    panel.setAttribute("data-open", "true");
  };

  const openMenu = () => {
    setRendered(true);
    setOpen(true);
  };

  useEffect(() => {
    if (!open || !rendered) return;
    const id = requestAnimationFrame(() => playOpen());
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, rendered]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const solid = (scrolled || heroRevealed) && !open;
  const mark = open || solid ? "text-ink" : "text-cream";
  const action = open || solid ? "text-ink" : "text-cream";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "border-b border-line bg-cream/95 backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-14 w-full max-w-none items-center justify-between gap-3 px-[var(--spacing-gutter)]">
          <a
            href="#top"
            className={`min-w-0 shrink pr-2 text-[0.58rem] font-semibold uppercase leading-snug tracking-[0.08em] transition-colors sm:text-[0.65rem] sm:tracking-[0.12em] md:text-[0.7rem] md:tracking-[0.14em] ${mark}`}
            onClick={() => {
              if (openRef.current) closeMenu();
            }}
          >
            {club.formalName} / Boxing Club
          </a>
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <a
              href="#programs"
              className={`text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:text-[0.7rem] sm:tracking-[0.14em] ${action}`}
              onClick={() => {
                if (openRef.current) closeMenu();
              }}
            >
              Programs
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={titleId}
              className={`text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:text-[0.7rem] sm:tracking-[0.14em] ${action}`}
              onClick={() => (open ? closeMenu() : openMenu())}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {rendered && (
        <nav
          ref={panelRef}
          id={titleId}
          className="menu-panel fixed inset-0 z-[60] flex flex-col text-ink"
          aria-label="Primary"
          aria-modal="true"
          role="dialog"
          data-open="false"
        >
          <div ref={bgRef} className="menu-bg absolute inset-0 bg-menu" aria-hidden />

          <div className="relative z-10 flex h-full flex-col px-[var(--spacing-gutter)] pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 overflow-hidden">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
                  {club.formalName} / Boxing Club
                </p>
                <p
                  ref={titleRef}
                  className="mt-1 text-[clamp(2.5rem,12vw,4rem)] font-semibold leading-none tracking-tight"
                >
                  Menu
                </p>
              </div>
              <button
                ref={closeWrapRef}
                type="button"
                aria-label="Close menu"
                className="relative mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                onClick={closeMenu}
              >
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 40 40" aria-hidden>
                  <circle
                    ref={closeRingRef}
                    cx="20"
                    cy="20"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeOpacity="0.35"
                    transform="rotate(-90 20 20)"
                  />
                </svg>
                <span aria-hidden>✕</span>
              </button>
            </div>

            <div ref={rowsRef} className="mt-6 flex-1 overflow-y-auto overscroll-contain">
              {navGroups.map((group) => (
                <div key={group.id} className="mb-8 last:mb-4">
                  <p className="sticky top-0 z-[1] mb-1 bg-menu/95 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink/45 backdrop-blur-sm">
                    {group.title}
                  </p>
                  <ul>
                    {group.links.map((link, index) => (
                      <li
                        key={`${group.id}-${link.href}-${link.n}`}
                        className="relative overflow-hidden"
                      >
                        <span
                          className="menu-rule absolute inset-x-0 top-0 h-px origin-left bg-ink/15"
                          aria-hidden
                        />
                        {index === group.links.length - 1 ? (
                          <span
                            className="menu-rule absolute inset-x-0 bottom-0 h-px origin-left bg-ink/15"
                            aria-hidden
                          />
                        ) : null}
                        <div className="overflow-hidden">
                          <a
                            href={link.href}
                            className="menu-row-text grid min-h-12 grid-cols-[2.5rem_1fr] items-center gap-3 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange md:min-h-0 md:items-baseline md:py-3.5"
                            onClick={(event) => {
                              const modified =
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey ||
                                event.button !== 0;
                              if (modified || !link.href.startsWith("/")) {
                                clearPendingNavigation();
                                closeMenu();
                                return;
                              }
                              event.preventDefault();
                              clearPendingNavigation();
                              closeMenu();
                              const delay = window.matchMedia("(prefers-reduced-motion: reduce)")
                                .matches
                                ? 0
                                : 280;
                              navTimerRef.current = window.setTimeout(() => {
                                navTimerRef.current = null;
                                navigate(link.href);
                              }, delay);
                            }}
                          >
                            <span className="text-sm font-medium text-ink/45">{link.n}</span>
                            <span className="text-[1.15rem] font-semibold tracking-tight md:text-[1.2rem]">
                              {link.label}
                            </span>
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="overflow-hidden border-t border-ink/10 pt-4">
              <div ref={footerRef}>
                <p className="text-sm font-medium text-ink">
                  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-ink align-middle" />
                  {club.locationLabel}
                </p>
                <p className="mt-3 flex justify-center gap-4 text-center text-xs text-ink/45">
                  {club.contactHref ? <a href={club.contactHref}>Contact</a> : null}
                  <a href={club.legalHref || "#"}>Legal</a>
                </p>
                <p className="mt-3 text-center text-xs text-ink/45">© {club.name}</p>
              </div>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
