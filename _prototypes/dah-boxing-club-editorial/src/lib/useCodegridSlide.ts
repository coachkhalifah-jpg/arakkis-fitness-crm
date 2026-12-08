import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Options = {
  split?: "lines" | "words";
  start?: string;
  end?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
  /**
   * Boutique animated-copy defaults to play-on-enter.
   * Culture stack uses scrub when Coach wants scroll-tied reveals.
   */
  scrub?: boolean | number;
};

/**
 * Boutique Codegrid SplitText slide mask (`animated-copy.js` / LB-SLIDE).
 * Default: play-once on enter. Pass `scrub` for scroll-linked stacks.
 */
export function useCodegridSlide(
  ref: RefObject<HTMLElement | null>,
  options: Options = {},
) {
  const {
    split = "lines",
    start = "top 88%",
    end = "top 45%",
    duration = 0.75,
    stagger = 0.1,
    delay = 0,
    scrub = false,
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
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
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

          if (scrub) {
            // Scroll-tied pull: line rises from the mask as you scroll
            // (Concept Driven feel, but progress follows the wheel/finger).
            tween = gsap.fromTo(
              targets,
              { yPercent: 115 },
              {
                yPercent: 0,
                ease: "none",
                stagger,
                immediateRender: false,
                scrollTrigger: {
                  trigger: el,
                  start,
                  end,
                  scrub: typeof scrub === "number" ? scrub : 0.55,
                  invalidateOnRefresh: true,
                },
              },
            );
            trigger = tween.scrollTrigger;
          } else {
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
          }
        },
      });
    };

    const boot = () => {
      run();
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
      trigger?.kill();
      tween?.kill();
      splitInstance?.revert();
    };
  }, [ref, split, start, end, duration, stagger, delay, scrub]);
}
