import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenisInstance } from "./scrollTo";

gsap.registerPlugin(ScrollTrigger);

function isTouchPrimary() {
  return (
    window.matchMedia("(hover: none)").matches ||
    window.matchMedia("(pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0
  );
}

/**
 * Desktop: Lenis smooth wheel + ScrollTrigger.
 * Touch / iPhone: native scroll only — Lenis syncTouch fights ST pins and
 * flashes empty pin-spacers (blank cream gaps) mid-scroll.
 */
export function useLenis() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (reduceMotion) return;

    // iOS / touch: skip Lenis entirely so Hero / Culture / Resilience pins scrub cleanly
    if (isTouchPrimary()) {
      const refresh = () => ScrollTrigger.refresh();
      requestAnimationFrame(refresh);
      const t1 = window.setTimeout(refresh, 250);
      const t2 = window.setTimeout(refresh, 900);
      window.addEventListener("load", refresh, { once: true });
      window.addEventListener("orientationchange", refresh);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.removeEventListener("load", refresh);
        window.removeEventListener("orientationchange", refresh);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2,
    });
    setLenisInstance(lenis);

    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", syncScrollTrigger);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    const t1 = window.setTimeout(refresh, 250);
    const t2 = window.setTimeout(refresh, 800);
    window.addEventListener("load", refresh, { once: true });

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(ticker);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);
}
