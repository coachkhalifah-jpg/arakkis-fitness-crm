import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealText, SectionLabel } from "../components/RevealText";
import { useClub } from "../lib/clubContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 06 — Our seasons.
 * Differentiates structured seasonal training from disconnected workouts.
 * Coach-approved seasons summary is the visible body; the old line-and-bar
 * motif is replaced by a scroll-filled timeline that lights each note in turn.
 */
export function Seasons() {
  const club = useClub();
  const { headlineLines, body, signatureLines, sealText } = club.seasons;
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = fillRef.current;
    if (!timeline || !fill) return;

    const steps = [...timeline.querySelectorAll<HTMLElement>(".seasons-timeline__step")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const drawTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(
        Math.max((window.innerHeight * 0.6 - rect.top) / rect.height, 0),
        1,
      );
      fill.style.transform = `scaleY(${progress})`;
      steps.forEach((step, index) => {
        step.classList.toggle("is-on", progress >= (index + 0.3) / steps.length);
      });
    };

    if (reduceMotion) {
      fill.style.transform = "scaleY(1)";
      steps.forEach((step) => step.classList.add("is-on"));
      return;
    }

    drawTimeline();
    window.addEventListener("scroll", drawTimeline, { passive: true });
    window.addEventListener("resize", drawTimeline);
    const trigger = ScrollTrigger.create({
      trigger: timeline,
      start: "top bottom",
      end: "bottom top",
      onUpdate: drawTimeline,
      onRefresh: drawTimeline,
    });
    return () => {
      trigger.kill();
      window.removeEventListener("scroll", drawTimeline);
      window.removeEventListener("resize", drawTimeline);
    };
  }, [body.length]);

  useEffect(() => {
    const seal = sealRef.current;
    if (!seal) return;

    const path = seal.querySelector("path");
    const textPath = seal.querySelector("textPath");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fitSealText = () => {
      if (!path || !textPath) return;
      textPath.removeAttribute("textLength");
      textPath.removeAttribute("lengthAdjust");
      const pathLength = path.getTotalLength();
      const textLength = textPath.getComputedTextLength();
      if (textLength <= 0) return;
      textPath.setAttribute("textLength", String(pathLength));
      textPath.setAttribute("lengthAdjust", "spacing");
    };

    void document.fonts.ready.then(fitSealText);
    fitSealText();

    const spinAnimation = () =>
      seal.getAnimations().find((animation) => animation instanceof CSSAnimation);

    const setSpinRate = (rate: number) => {
      if (reduceMotion) return;
      const animation = spinAnimation();
      if (animation) animation.playbackRate = rate;
    };

    const speedUp = () => setSpinRate(4);
    const slowDown = () => setSpinRate(1);

    seal.addEventListener("pointerenter", speedUp);
    seal.addEventListener("pointerleave", slowDown);

    return () => {
      seal.removeEventListener("pointerenter", speedUp);
      seal.removeEventListener("pointerleave", slowDown);
      setSpinRate(1);
    };
  }, [sealText]);

  return (
    <section
      id="seasons"
      className="seasons-editorial bg-cream px-[var(--spacing-gutter)] pb-[var(--spacing-section)] pt-4"
      aria-label="Our seasons"
    >
      <div className="seasons-editorial__frame">
        <div className="seasons-editorial__intro">
          <SectionLabel index="06" title="Our seasons" className="seasons-editorial__label" />

          <svg ref={sealRef} className="seasons-seal" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path
                id="seasons-seal-circ"
                d="M100,100 m-79.5,0 a79.5,79.5 0 1,1 159,0 a79.5,79.5 0 1,1 -159,0"
              />
            </defs>
            <text>
              <textPath href="#seasons-seal-circ">{sealText}</textPath>
            </text>
            <circle cx="100" cy="100" r="18" fill="var(--color-orange)" />
          </svg>

          <RevealText
            as="h2"
            className="seasons-editorial__headline"
            lines={[...headlineLines]}
            stagger={0.08}
          />
        </div>

        <div className="seasons-timeline" ref={timelineRef}>
          <div className="seasons-timeline__fill" ref={fillRef} />
          {body.map((paragraph) => (
            <div key={paragraph} className="seasons-timeline__step">
              <p>{paragraph}</p>
            </div>
          ))}
        </div>

        <p className="seasons-editorial__signature">
          {signatureLines.map((line) => (
            <span key={line} className="seasons-editorial__signature-line">
              {line}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
