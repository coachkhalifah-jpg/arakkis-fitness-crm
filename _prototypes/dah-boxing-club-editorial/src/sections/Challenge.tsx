import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";
import type { ChallengeType } from "../components/PrototypeChrome";
import { club } from "../data/club";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Props = {
  type?: ChallengeType;
};

/**
 * Section 04 — natural scroll through Challenge, then a short pinned
 * culmination that keeps the closing line + Resilience together.
 *
 * Type A/B/C: typography experiments for review (PrototypeChrome).
 */
export function Challenge({ type = "a" }: Props) {
  const { headlineLines, body } = club.challenge;
  const leadBody = body.slice(0, -1);
  const closingLine = body[body.length - 1] ?? "";
  const culminationRef = useRef<HTMLDivElement | null>(null);
  const resilienceRef = useRef<HTMLHeadingElement | null>(null);

  useLayoutEffect(() => {
    const stage = culminationRef.current;
    const heading = resilienceRef.current;
    if (!stage || !heading) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set(heading, { clearProps: "all" });
      return;
    }

    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;
    let split: InstanceType<typeof SplitText> | undefined;

    const teardown = () => {
      tl?.scrollTrigger?.kill(true);
      tl?.kill();
      tl = undefined;
      split?.revert();
      split = undefined;
    };

    const build = () => {
      if (cancelled) return;
      teardown();

      split = SplitText.create(heading, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        linesClass: "line",
      });
      gsap.set(split.lines, { yPercent: 115 });

      // Brief pin — closing line + Resilience stay as one composition
      const pinDistance = () =>
        Math.round(window.innerHeight * (window.innerWidth < 768 ? 0.35 : 0.4));

      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top 72%",
          end: () => `+=${pinDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "challenge-resilience-culmination",
        },
      });

      tl.to(split.lines, { yPercent: 0, duration: 1, stagger: 0.04 }, 0);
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
      teardown();
    };
  }, [type]);

  const headlineClass =
    type === "b"
      ? "codegrid-about__display codegrid-about__display--challenge-b"
      : type === "c"
        ? "codegrid-about__display codegrid-about__display--challenge-c"
        : "codegrid-about__display codegrid-about__display--challenge";

  const bodyClass =
    type === "b"
      ? "codegrid-about__copy codegrid-about__copy--cream codegrid-about__copy--challenge-b"
      : type === "c"
        ? "codegrid-about__copy codegrid-about__copy--cream codegrid-about__copy--challenge-c"
        : "codegrid-about__copy codegrid-about__copy--cream";

  const rowAlign =
    type === "b"
      ? "codegrid-about__row codegrid-about__row--challenge-center"
      : type === "c"
        ? "codegrid-about__row codegrid-about__row--challenge-airy"
        : "codegrid-about__row";

  const closingAlign =
    type === "b"
      ? "challenge-culmination__closing challenge-culmination__closing--center"
      : "challenge-culmination__closing";

  return (
    <section id="challenge" className={`codegrid-about bg-ink text-cream challenge-type-${type}`}>
      <div className="codegrid-about__container px-[var(--spacing-gutter)] pt-[var(--spacing-section)] pb-0">
        <SectionLabel index="04" title="The challenge" tone="cream" />

        <div className={`codegrid-about__rows mt-5 ${type === "c" ? "challenge-rows--airy" : ""}`}>
          {headlineLines.map((line) => (
            <div key={line} className={rowAlign}>
              <div className="codegrid-about__col">
                <CodegridSlide
                  as="h2"
                  className={headlineClass}
                  scrub={0.5}
                  start="top 95%"
                  end="top 55%"
                >
                  {line}
                </CodegridSlide>
              </div>
            </div>
          ))}

          {leadBody.map((paragraph) => (
            <div key={paragraph} className={`${rowAlign} codegrid-about__row--copy`}>
              <div className="codegrid-about__col codegrid-about__col--copy">
                <CodegridSlide
                  as="p"
                  className={bodyClass}
                  scrub={0.5}
                  start="top 95%"
                  end="top 65%"
                  stagger={0.05}
                >
                  {paragraph}
                </CodegridSlide>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Closing line → You will build → Resilience (one pinned composition) */}
      <div
        ref={culminationRef}
        id="resilience"
        className="challenge-culmination"
        aria-label="Resilience"
      >
        <div className="challenge-culmination__inner">
          <p className={`${bodyClass} ${closingAlign}`}>{closingLine}</p>
          <p className={`${bodyClass} ${closingAlign} challenge-culmination__lead-in`}>
            You will build
          </p>
          <h2
            ref={resilienceRef}
            className="codegrid-about__display codegrid-about__display--resilience"
          >
            Resilience.
          </h2>
        </div>
      </div>
    </section>
  );
}
