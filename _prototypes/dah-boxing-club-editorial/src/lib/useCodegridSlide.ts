import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Options = {
  /** "lines" (default) or "words" — matches boutique data-animate-variant */
  split?: "lines" | "words";
  start?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
};

/**
 * Exact boutique Codegrid slide mask from animated-copy.js:
 * SplitText + mask, yPercent 100 → 0, power3.out, ScrollTrigger play-on-enter.
 */
export function useCodegridSlide(
  ref: RefObject<HTMLElement | null>,
  options: Options = {},
) {
  const {
    split = "lines",
    start = "top 70%",
    duration = 0.75,
    stagger = 0.1,
    delay = 0,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    let splitInstance: InstanceType<typeof SplitText> | undefined;
    let trigger: ScrollTrigger | undefined;
    let tween: gsap.core.Tween | undefined;

    const run = () => {
      splitInstance?.revert();
      trigger?.kill();
      tween?.kill();

      splitInstance = SplitText.create(el, {
        type: split,
        mask: split,
        autoSplit: true,
        linesClass: "line",
        wordsClass: "word",
        onSplit(self: { lines: Element[]; words: Element[] }) {
          const targets = split === "words" ? self.words : self.lines;
          gsap.set(targets, { yPercent: 100 });

          tween = gsap.to(targets, {
            yPercent: 0,
            duration,
            ease: "power3.out",
            delay,
            stagger,
            paused: true,
          });

          trigger = ScrollTrigger.create({
            trigger: el,
            start,
            animation: tween,
            toggleActions: "play none none none",
            invalidateOnRefresh: true,
          });
        },
      });
    };

    const fontsReady = document.fonts?.ready;
    let cancelled = false;

    const boot = () => {
      if (cancelled) return;
      run();
      ScrollTrigger.refresh();
    };

    if (fontsReady && typeof fontsReady.then === "function") {
      fontsReady.then(boot).catch(boot);
    } else {
      boot();
    }

    const onResize = () => {
      // autoSplit-style refresh on resize
      boot();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      trigger?.kill();
      tween?.kill();
      splitInstance?.revert();
    };
  }, [ref, split, start, duration, stagger, delay]);
}
