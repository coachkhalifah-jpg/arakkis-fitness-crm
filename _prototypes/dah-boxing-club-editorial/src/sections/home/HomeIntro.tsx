import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CodegridSlide } from "../../components/CodegridSlide";
import { TiltDisplay } from "../../components/TiltDisplay";
import { home } from "../../data/home";

gsap.registerPlugin(ScrollTrigger);

/**
 * HOME landing — The coach.
 * Accent 11: portrait parallax vs type (desktop).
 * Accent 6: cursor tilt on the name headline only.
 */
export function HomeIntro() {
  const [first, second] = home.intro.paragraphs;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLElement | null>(null);
  const typeARef = useRef<HTMLDivElement | null>(null);
  const typeBRef = useRef<HTMLDivElement | null>(null);
  const typeCRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const typeNodes = [typeARef.current, typeBRef.current, typeCRef.current].filter(
      Boolean,
    ) as HTMLElement[];
    if (!section || !media || typeNodes.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const triggers: ScrollTrigger[] = [];
      const tweens: gsap.core.Tween[] = [];

      const portrait = gsap.to(media, {
        yPercent: 14,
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

      const copy = gsap.to(typeNodes, {
        yPercent: -7,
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
      className="home-panel home-panel--bone home-about home-about--landing"
      aria-label="The coach"
    >
      <div ref={typeARef} className="home-about__type-block">
        <p className="home-stack__kicker">{home.intro.sectionLabel}</p>

        <div className="home-about__row">
          <div className="home-about__col">
            <TiltDisplay className="home-about__tilt">
              <CodegridSlide as="h2" className="home-about__display" start="top 95%" delay={0.15}>
                {home.intro.nameLine}
              </CodegridSlide>
            </TiltDisplay>
          </div>
        </div>
      </div>

      <div className="home-about__row home-about__row--split">
        <div ref={typeBRef} className="home-about__col home-about__col--copy">
          <CodegridSlide as="p" className="home-about__copy" start="top 95%" delay={0.28}>
            {first}
          </CodegridSlide>
        </div>
        <figure ref={mediaRef} className="home-about__media">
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

      {second ? (
        <div className="home-about__row home-about__row--split home-about__row--reverse">
          <div ref={typeCRef} className="home-about__col home-about__col--copy">
            <CodegridSlide as="p" className="home-about__copy" start="top 92%" delay={0.1}>
              {second}
            </CodegridSlide>
          </div>
          <div className="home-about__col" aria-hidden>
            <p className="home-about__ghost">Coach</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
