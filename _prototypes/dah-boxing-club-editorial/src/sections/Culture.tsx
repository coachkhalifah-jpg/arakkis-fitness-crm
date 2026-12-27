import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useClub } from "../lib/clubContext";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Section 03 — top-docked pin under the nav.
 * Keep pin distance compact (≈1 viewport) so Programs / Challenge
 * ScrollTriggers stay stable. Stack builds downward under the header.
 */
/** Nav h-14 + air — px only (rem in ST start can mis-pin). */
const navOffsetPx = () => Math.round(3.5 * 16 + 28);

export function Culture() {
  const club = useClub();
  const STACK = club.culture.stack;
  const cultureYellow = club.culture.background === "yellow";
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowsRef = useRef<HTMLDivElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const rows = rowsRef.current;
    const stackWindow = windowRef.current;
    if (!section || !rows) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;
    const splits: InstanceType<typeof SplitText>[] = [];

    const teardown = () => {
      tl?.scrollTrigger?.kill(true);
      tl?.kill();
      tl = undefined;
      splits.splice(0).forEach((s) => s.revert());
      gsap.set(rows, { clearProps: "transform" });
    };

    const build = () => {
      if (cancelled) return;
      teardown();

      const units = Array.from(rows.querySelectorAll<HTMLElement>("[data-culture-unit]"));
      const lineTargets: Element[] = [];

      units.forEach((unit) => {
        const split = SplitText.create(unit, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "line",
        });
        splits.push(split);
        gsap.set(split.lines, { yPercent: 110 });
        lineTargets.push(...split.lines);
      });

      // Compact pin — same ballpark as pre-regression (1vh). Content-based
      // distances inflated ST layout and broke Programs / Challenge reveals.
      const pinDistance = () => Math.round(window.innerHeight);
      const touch =
        window.matchMedia("(hover: none)").matches ||
        window.matchMedia("(pointer: coarse)").matches;

      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: () => `top ${navOffsetPx()}px`,
          end: () => `+=${pinDistance()}`,
          pin: true,
          pinSpacing: true,
          // Lagged scrub + Lenis fought iOS and flashed empty pin-spacers
          scrub: touch ? true : 0.45,
          anticipatePin: touch ? 0 : 1,
          pinType: touch ? "fixed" : "transform",
          invalidateOnRefresh: true,
          id: "culture-pin-scrub-top",
        },
      });

      const revealSpan = 0.78;
      const step = revealSpan / Math.max(lineTargets.length, 1);
      lineTargets.forEach((line, i) => {
        tl!.to(
          line,
          {
            yPercent: 0,
            duration: step * 1.25,
          },
          i * step * 0.82,
        );
      });

      const overflow = () => {
        const windowH = stackWindow?.clientHeight || Math.round(window.innerHeight * 0.62);
        return Math.max(0, rows.scrollHeight - windowH);
      };
      tl.to(
        rows,
        {
          y: () => -overflow(),
          duration: 0.28,
        },
        0.72,
      );
    };

    const boot = () => {
      build();
      // Single deferred refresh — avoid refresh storms that snap other tweens
      requestAnimationFrame(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    };

    const fontsReady = document.fonts?.ready;
    if (fontsReady && typeof fontsReady.then === "function") {
      fontsReady.then(boot).catch(boot);
    } else {
      boot();
    }

    // Refresh only — do not rebuild SplitText / kill neighboring triggers
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      teardown();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="culture"
      className={`codegrid-about codegrid-about--culture-pin text-ink ${
        cultureYellow ? "codegrid-about--culture-yellow bg-yellow" : "bg-orange"
      }`}
      aria-label="Our culture"
    >
      <div className="culture-stage px-[var(--spacing-gutter)]">
        <p className="culture-first-line" aria-hidden={false}>
          <span className="culture-first-line__index">03</span>
          <span className="culture-first-line__rule" aria-hidden>
            /
          </span>
          <span className="culture-first-line__title">Our culture</span>
        </p>

        <div ref={windowRef} className="culture-stack-window">
          <div
            ref={rowsRef}
            className="codegrid-about__rows culture-stack-rows will-change-transform"
          >
            {STACK.map((item) => {
              const emphasize = "emphasize" in item && item.emphasize;
              const isLongDisplay = item.kind === "display" && item.text.length > 10 && !emphasize;

              return (
                <div
                  key={`${item.kind}-${item.text}`}
                  className={
                    item.kind === "display"
                      ? emphasize
                        ? "codegrid-about__row codegrid-about__row--lead"
                        : "codegrid-about__row"
                      : "codegrid-about__row codegrid-about__row--copy"
                  }
                >
                  <div
                    className={
                      item.kind === "display"
                        ? "codegrid-about__col"
                        : "codegrid-about__col codegrid-about__col--copy"
                    }
                  >
                    {item.kind === "display" ? (
                      <h2
                        data-culture-unit
                        className={
                          emphasize
                            ? "codegrid-about__display codegrid-about__display--lead"
                            : isLongDisplay
                              ? "codegrid-about__display codegrid-about__display--long"
                              : "codegrid-about__display"
                        }
                      >
                        {item.text}
                      </h2>
                    ) : (
                      <p data-culture-unit className="codegrid-about__copy">
                        {item.text}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
