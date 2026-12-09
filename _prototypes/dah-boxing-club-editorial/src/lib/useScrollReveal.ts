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
 * Masked scroll-up reveal (Codegrid play-on-enter).
 * GSAP owns transform only — no competing CSS translate.
 */
export function useScrollReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {},
) {
  const { start = "top 70%", stagger = 0.1, duration = 0.75, yPercent = 100 } = options;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = root.querySelectorAll<HTMLElement>(".reveal-line");
    if (!lines.length) return;

    let tween: gsap.core.Tween | undefined;
    let trigger: ScrollTrigger | undefined;

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      return;
    }

    gsap.set(lines, { yPercent });

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      tween = gsap.to(lines, {
        yPercent: 0,
        duration,
        ease: "power3.out",
        stagger,
        overwrite: true,
      });
    };

    trigger = ScrollTrigger.create({
      trigger: root,
      start,
      once: true,
      invalidateOnRefresh: true,
      onEnter: play,
      // After pin-spacer refresh, play once if we already passed start
      onRefresh: (self) => {
        if (!played && (self.progress > 0 || self.isActive)) play();
      },
    });

    // Don't call ScrollTrigger.refresh() per instance — Culture / App
    // already refresh after layout shifts. Extra refreshes snap scrub tweens.

    return () => {
      trigger?.kill();
      tween?.kill();
      gsap.set(lines, { clearProps: "transform" });
    };
  }, [containerRef, start, stagger, duration, yPercent]);
}
