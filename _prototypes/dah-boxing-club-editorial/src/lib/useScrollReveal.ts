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
  const {
    start = "top 85%",
    stagger = 0.1,
    duration = 0.95,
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

    let tween: gsap.core.Tween | undefined;
    let trigger: ScrollTrigger | undefined;

    if (reduceMotion) {
      gsap.set(lines, { yPercent: 0 });
      return;
    }

    gsap.set(lines, { yPercent });

    const play = () => {
      if (!tween) {
        tween = gsap.to(lines, {
          yPercent: 0,
          duration,
          ease: "power3.out",
          stagger,
          overwrite: true,
        });
      } else {
        tween.play(0);
      }
    };

    trigger = ScrollTrigger.create({
      trigger: root,
      start,
      once: true,
      invalidateOnRefresh: true,
      onEnter: play,
      // After pin-spacer refresh, if already past start, still play
      onRefresh: (self) => {
        if (self.progress > 0 || self.isActive) play();
      },
    });

    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    const t = window.setTimeout(refresh, 160);
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready?.then(refresh).catch(() => {});

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      trigger?.kill();
      tween?.kill();
      gsap.set(lines, { clearProps: "transform" });
    };
  }, [containerRef, start, stagger, duration, yPercent]);
}
