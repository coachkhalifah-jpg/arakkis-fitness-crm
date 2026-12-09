import { useLayoutEffect, type RefObject } from "react";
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
  /**
   * Mini sticky pause while the line finishes pulling up (ScrollTrigger pin).
   * Pass true for a short default distance, or a string like "+=22%".
   */
  pin?: boolean | string;
};

/**
 * Boutique Codegrid SplitText slide mask (`animated-copy.js` / LB-SLIDE).
 * Default: play-once on enter. Pass `scrub` (+ optional `pin`) for pull-up stacks.
 */
export function useCodegridSlide(ref: RefObject<HTMLElement | null>, options: Options = {}) {
  const {
    split = "lines",
    start = "top 88%",
    end = "top 45%",
    duration = 0.75,
    stagger = 0.1,
    delay = 0,
    scrub = false,
    pin = false,
  } = options;

  // Layout effect so SplitText/pin DOM is restored before React unmounts.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return;

    let splitInstance: InstanceType<typeof SplitText> | undefined;
    let trigger: ScrollTrigger | undefined;
    let tween: gsap.core.Tween | undefined;
    let cancelled = false;

    const teardown = () => {
      trigger?.kill(true);
      tween?.kill();
      splitInstance?.revert();
      trigger = undefined;
      tween = undefined;
      splitInstance = undefined;
    };

    const run = () => {
      if (cancelled) return;
      teardown();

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
            const pinTarget = (el.closest(".codegrid-about__row") as HTMLElement | null) || el;
            const usePin = Boolean(pin);
            const pinEnd = typeof pin === "string" ? pin : pin ? "+=64" : end;

            // Scroll-tied pull; optional short pin = mini sticky.
            // Keep pin distances in small px values — % pins stacked and skipped 04.
            tween = gsap.fromTo(
              targets,
              { yPercent: 115 },
              {
                yPercent: 0,
                ease: "none",
                stagger,
                immediateRender: false,
                scrollTrigger: {
                  trigger: usePin ? pinTarget : el,
                  start: usePin ? "top 80%" : start,
                  end: usePin ? pinEnd : end,
                  scrub: typeof scrub === "number" ? scrub : 0.45,
                  pin: usePin,
                  pinSpacing: usePin,
                  anticipatePin: usePin ? 1 : 0,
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
    };

    const fontsReady = document.fonts?.ready;
    if (fontsReady && typeof fontsReady.then === "function") {
      fontsReady.then(boot).catch(boot);
    } else {
      boot();
    }

    // Invalidate geometry only — full rebuild on resize fought Culture's pin
    // and made Challenge scrub / neighboring slides snap or skip.
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!cancelled) ScrollTrigger.refresh();
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      teardown();
    };
  }, [ref, split, start, end, duration, stagger, delay, scrub, pin]);
}
