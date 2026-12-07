import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  start?: string;
  stagger?: number;
  duration?: number;
  yPercent?: number;
};

/**
 * Masked text scroll-up reveal (Codegrid-style), no aberration filters.
 * Animates `.reveal-line` children inside the container.
 */
export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {},
) {
  const {
    start = "top 85%",
    stagger = 0.08,
    duration = 0.9,
    yPercent = 110,
  } = options;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const lines = root.querySelectorAll<HTMLElement>(".reveal-line");
    if (!lines.length) return;

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      return;
    }

    gsap.set(lines, { yPercent });

    const tween = gsap.to(lines, {
      yPercent: 0,
      duration,
      ease: "power3.out",
      stagger,
      scrollTrigger: {
        trigger: root,
        start,
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [containerRef, start, stagger, duration, yPercent]);
}
