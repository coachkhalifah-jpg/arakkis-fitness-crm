import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CodegridSlide } from "../components/CodegridSlide";
import { SectionLabel } from "../components/RevealText";
import { useClub } from "../lib/clubContext";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Section 04 — Intimate / quiet Challenge + Resilience sequence.
 * Centered, restrained headline; largest type reserved for Resilience.
 */
export function Challenge() {
  const club = useClub();
  const { headlineLines, body, culminationLead, resilienceWord } = club.challenge;
  const culminationWord = resilienceWord ?? "Resilience.";
  const culminationFitsLongWord = culminationWord.replace(/\.$/, "").length > 11;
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

      const pinDistance = () =>
        Math.round(window.innerHeight * (window.innerWidth < 768 ? 0.2 : 0.26));
      const touch =
        window.matchMedia("(hover: none)").matches ||
        window.matchMedia("(pointer: coarse)").matches;

      tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top 78%",
          end: () => `+=${pinDistance()}`,
          pin: true,
          pinSpacing: true,
          scrub: touch ? true : 0.2,
          anticipatePin: touch ? 0 : 1,
          pinType: touch ? "fixed" : "transform",
          invalidateOnRefresh: true,
          id: "challenge-resilience-intimate",
        },
      });

      tl.to(split.lines, { yPercent: 0, duration: 1, stagger: 0.03 }, 0);
    };

    const boot = () => {
      build();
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

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!cancelled) boot();
      }, 160);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      teardown();
    };
  }, []);

  const headlineClass = "codegrid-about__display codegrid-about__display--challenge";
  const bodyClass =
    "codegrid-about__copy codegrid-about__copy--cream codegrid-about__copy--challenge";

  return (
    <section
      id="challenge"
      className="codegrid-about challenge-intimate bg-ink text-cream"
      aria-label="The challenge"
    >
      <div className="challenge-shell px-[var(--spacing-gutter)]">
        <SectionLabel index="04" title="The challenge" tone="cream" />

        <div className="challenge-board challenge-board--intimate">
          <div className="challenge-board__headline">
            {headlineLines.map((line) => (
              <CodegridSlide
                key={line}
                as="h2"
                className={headlineClass}
                start="top 90%"
                duration={0.7}
                stagger={0.06}
              >
                {line}
              </CodegridSlide>
            ))}
          </div>

          <div className="challenge-board__copy">
            {body.map((paragraph) => (
              <CodegridSlide
                key={paragraph}
                as="p"
                className={bodyClass}
                start="top 92%"
                duration={0.65}
                stagger={0.04}
              >
                {paragraph}
              </CodegridSlide>
            ))}
          </div>

          <div
            ref={culminationRef}
            id="resilience"
            className="challenge-culmination"
            aria-label={culminationWord.replace(/\.$/, "")}
          >
            <div className="challenge-culmination__inner">
              <p
                className={`${bodyClass} challenge-culmination__closing challenge-culmination__closing--center`}
              >
                {culminationLead}
              </p>
              <h2
                ref={resilienceRef}
                className={`codegrid-about__display codegrid-about__display--resilience${
                  culminationFitsLongWord ? " codegrid-about__display--resilience-fit" : ""
                }`}
              >
                {culminationWord}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
