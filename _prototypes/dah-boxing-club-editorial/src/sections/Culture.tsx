import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { SectionLabel } from "../components/RevealText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Section 03 — tight Concept Driven stack.
 * One short section pin + scrubbed timeline (not per-line pins) so lines stay
 * close and section 04 isn’t skipped into Resilience.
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

export function Culture() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const splits: InstanceType<typeof SplitText>[] = [];
    let trigger: ScrollTrigger | undefined;
    let tween: gsap.core.Timeline | undefined;
    let cancelled = false;

    const boot = () => {
      if (cancelled) return;
      splits.forEach((s) => s.revert());
      splits.length = 0;
      trigger?.kill();
      tween?.kill();

      const units = [
        ...stack.querySelectorAll<HTMLElement>("[data-stack-unit]"),
      ];
      const groups: Element[][] = [];

      units.forEach((unit) => {
        const split = SplitText.create(unit, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          linesClass: "line",
        });
        splits.push(split);
        gsap.set(split.lines, { yPercent: 115 });
        groups.push(split.lines);
      });

      const tl = gsap.timeline({ paused: true });
      groups.forEach((lines, index) => {
        tl.to(
          lines,
          {
            yPercent: 0,
            ease: "none",
            duration: 0.22,
            stagger: 0.04,
          },
          index * 0.16,
        );
      });
      tween = tl;

      // One pin for the whole stack — mini sticky without stacking spacers.
      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top 68%",
        end: () => `+=${Math.round(window.innerHeight * 0.7)}px`,
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        animation: tl,
        invalidateOnRefresh: true,
      });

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
      trigger?.kill();
      tween?.kill();
      splits.forEach((s) => s.revert());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="culture"
      className="codegrid-about bg-orange text-ink"
    >
      <div className="codegrid-about__container px-[var(--spacing-gutter)]">
        <SectionLabel index="03" title="Our culture" tone="on-orange" />

        <div ref={stackRef} className="codegrid-about__rows mt-5">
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
                      data-stack-unit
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
                    <p data-stack-unit className="codegrid-about__copy">
                      {item.text}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
