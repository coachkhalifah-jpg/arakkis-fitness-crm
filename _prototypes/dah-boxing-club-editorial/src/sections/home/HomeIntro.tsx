import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CodegridSlide } from "../../components/CodegridSlide";
import { TiltDisplay } from "../../components/TiltDisplay";
import { home } from "../../data/home";

gsap.registerPlugin(ScrollTrigger);

/**
 * HOME landing — The coach.
 * Desktop: type lockup (copy rail flush beside portrait).
 * Mobile: stacked composition (unchanged rhythm).
 * Accent 11: portrait parallax vs type (desktop).
 * Accent 6: cursor tilt on the name headline only.
 */
export function HomeIntro() {
  const [first, second] = home.intro.paragraphs;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const rail = railRef.current;
    if (!section || !media || !rail) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const triggers: ScrollTrigger[] = [];
      const tweens: gsap.core.Tween[] = [];

      const portrait = gsap.to(media, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      tweens.push(portrait);
      if (portrait.scrollTrigger) triggers.push(portrait.scrollTrigger);

      const copy = gsap.to(rail, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      tweens.push(copy);
      if (copy.scrollTrigger) triggers.push(copy.scrollTrigger);

      return () => {
        triggers.forEach((t) => t.kill());
        tweens.forEach((t) => t.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id={home.intro.id}
      ref={sectionRef}
      className="home-panel home-panel--bone home-about home-about--landing home-about--lockup"
      aria-label="The coach"
    >
      <div className="home-about__lockup">
        <div ref={railRef} className="home-about__rail">
          <p className="home-stack__kicker">{home.intro.sectionLabel}</p>

          <TiltDisplay className="home-about__tilt home-about__tilt--lockup">
            <CodegridSlide
              as="h2"
              className="home-about__display home-about__display--lockup"
              start="top 95%"
              delay={0.15}
            >
              {home.intro.nameLine}
            </CodegridSlide>
          </TiltDisplay>

          <div className="home-about__copy-stack">
            <CodegridSlide as="p" className="home-about__copy" start="top 95%" delay={0.28}>
              {first}
            </CodegridSlide>
            {second ? (
              <CodegridSlide as="p" className="home-about__copy" start="top 92%" delay={0.1}>
                {second}
              </CodegridSlide>
            ) : null}
          </div>
        </div>

        <figure ref={mediaRef} className="home-about__media home-about__media--lockup">
          <img
            src={home.intro.portraitSrc}
            alt={home.intro.portraitAlt}
            width={720}
            height={900}
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
