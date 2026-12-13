import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProofClip } from "../../components/ProofClip";
import { home } from "../../data/home";

gsap.registerPlugin(ScrollTrigger);

/** Soft diamond → frame open (accent 7). */
const DIAMOND = "polygon(50% 28%, 72% 50%, 50% 72%, 28% 50%)";
const FULL = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

/**
 * Daylight proof band — accent 7.
 * Desktop: cinema gate — source stays near native scale inside a framed stage;
 * blurred atmosphere + grain fill the band so we don't upscale pixels full-bleed.
 */
export function HomeProofBand() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(stage, { clipPath: FULL, webkitClipPath: FULL, rotate: 0, clearProps: "transform" });
      section.classList.add("is-open");
      return;
    }

    gsap.set(stage, {
      clipPath: DIAMOND,
      webkitClipPath: DIAMOND,
      rotate: 18,
      transformOrigin: "50% 50%",
    });

    const tween = gsap.to(stage, {
      clipPath: FULL,
      webkitClipPath: FULL,
      rotate: 0,
      duration: 1.35,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        once: true,
        onEnter: () => section.classList.add("is-open"),
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id={home.proof.daylight.id}
      ref={sectionRef}
      className="home-proof-band home-proof-band--day home-proof-reveal"
      aria-label={home.proof.daylight.label}
    >
      {/* Soft fill — same clip, heavily blurred; never the focal plane */}
      <div className="home-proof-reveal__atmosphere" aria-hidden>
        <video
          className="home-proof-reveal__atmosphere-video"
          src={home.proof.daylight.src}
          muted
          playsInline
          autoPlay
          loop
          preload="metadata"
        />
      </div>

      <div ref={stageRef} className="home-proof-reveal__stage">
        <ProofClip
          src={home.proof.daylight.src}
          label={home.proof.daylight.label}
          tone="day"
          className="home-proof-reveal__clip"
        />
      </div>

      <div className="home-proof-reveal__grain" aria-hidden />
      <div className="home-proof-reveal__vignette" aria-hidden />
    </section>
  );
}
