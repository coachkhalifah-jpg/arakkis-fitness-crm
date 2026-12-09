import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Boutique CG-LENIS / LB-LENIS — smooth scroll wired to ScrollTrigger.
 * iOS: also listen to native scroll — Lenis syncTouch can miss frames, which
 * leaves pinned/scrubbed sections looking static on iPhone.
 */
export function useLenis() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      // Native scroll still drives ScrollTrigger when motion is allowed in ST hooks.
      // Reduce Motion is honored inside each section hook.
      return;
    }

    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const isMobile = window.innerWidth <= 1000 || isTouch;

    const lenis = new Lenis({
      duration: isMobile ? 0.8 : 1.2,
      lerp: isMobile ? 0.075 : 0.1,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: isMobile ? 1.35 : 2,
      // Keep touch closer to native on iOS so ScrollTrigger scrub stays in sync
      syncTouchLerp: isMobile ? 0.12 : 0.1,
      touchInertiaExponent: isMobile ? 1.35 : 1.7,
    });

    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", syncScrollTrigger);
    // Fallback: if iOS falls through to native scroll, ST still updates
    window.addEventListener("scroll", syncScrollTrigger, { passive: true });

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    // iOS URL-bar resize thrash — ignore mobile resize for pin math
    ScrollTrigger.config({ ignoreMobileResize: true });

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    const t1 = window.setTimeout(refresh, 250);
    const t2 = window.setTimeout(refresh, 800);
    const t3 = window.setTimeout(refresh, 1600);
    window.addEventListener("load", refresh, { once: true });
    window.addEventListener("orientationchange", refresh);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener("load", refresh);
      window.removeEventListener("orientationchange", refresh);
      window.removeEventListener("scroll", syncScrollTrigger);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);
}
