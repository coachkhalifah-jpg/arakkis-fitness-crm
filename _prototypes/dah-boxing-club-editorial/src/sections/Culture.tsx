import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Section 03 — “03 / Our culture” is the first line of the chapter: always
 * visible at the top of the pinned stage. Display/copy lines scrub in below it;
 * only those rows translate, so the header never leaves the section top.
 */
const STACK = [
  { kind: "display", text: "Everyone Starts", emphasize: true },
  { kind: "display", text: "Somewhere." },
  { kind: "copy", text: "Regardless of experience" },
  {
    kind: "copy",
    text: "All we ask is that you show up with respect, kindness and humility.",
  },
  { kind: "display", text: "Respect." },
  { kind: "display", text: "Kindness." },
  { kind: "display", text: "Humility." },
] as const;

const NAV_OFFSET = "3.5rem";

export function Culture() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rows = rowsRef.current;
    if (!section || !rows) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;
    const splits: InstanceType<typeof SplitText>[] = [];

    const build = () => {
      if (cancelled) return;
      tl?.scrollTrigger?.kill();
      tl?.kill();
      splits.splice(0).forEach((s) => s.revert());
      gsap.set(rows, { clearProps: "transform" });

      const units = Array.from(
        rows.querySelectorAll<HTMLElement>("[data-culture-unit]"),
      );
      const lineTargets: Element[] = [];

      units.forEach((unit) => {
        const split = SplitText.create(unit, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "line",
        });
        splits.push(split);
        gsap.set(split.lines, { yPercent: 115 });
        lineTargets.push(...split.lines);
      });

      const pinDistance = () => Math.round(window.innerHeight);

      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: `top ${NAV_OFFSET}`,
          end: () => `+=${pinDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "culture-pin-scrub",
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

      const overflow = () =>
        Math.max(0, rows.scrollHeight - window.innerHeight * 0.62);
      tl.to(
        rows,
        {
          y: () => -overflow(),
          duration: 0.28,
        },
        0.72,
      );

      ScrollTrigger.refresh();
    };

    const boot = () => {
      build();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const fontsReady = document.fonts?.ready;
    if (fontsReady && typeof fontsReady.then === "function") {
      fontsReady.then(boot).catch(boot);
    } else {
      boot();
    }

    window.addEventListener("resize", boot);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", boot);
      tl?.scrollTrigger?.kill();
      tl?.kill();
      splits.forEach((s) => s.revert());
      gsap.set(rows, { clearProps: "transform" });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="culture"
      className="codegrid-about codegrid-about--culture-pin bg-orange text-ink"
      aria-label="Our culture"
    >
      <div className="culture-stage px-[var(--spacing-gutter)]">
        {/* First line of the chapter — not scrubbed, not translated */}
        <p className="culture-first-line" aria-hidden={false}>
          <span className="culture-first-line__index">03</span>
          <span className="culture-first-line__rule" aria-hidden>
            /
          </span>
          <span className="culture-first-line__title">Our culture</span>
        </p>

        <div className="culture-stack-window">
          <div
            ref={rowsRef}
            className="codegrid-about__rows will-change-transform"
          >
            {STACK.map((item) => {
              const emphasize = "emphasize" in item && item.emphasize;
              const isLongDisplay =
                item.kind === "display" && item.text.length > 10 && !emphasize;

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
