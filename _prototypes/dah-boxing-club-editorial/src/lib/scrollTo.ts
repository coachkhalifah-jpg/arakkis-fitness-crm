import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

/** Parent nav is fixed `h-14` — keep scroll targets clear of the chrome. */
const NAV_OFFSET_PX = -56;

/**
 * Smooth-scroll to a selector or element.
 * Uses Lenis when active (desktop); native scroll otherwise (touch / reduced-motion).
 */
export function scrollToTarget(
  target: string | HTMLElement,
  options?: { offset?: number; duration?: number; immediate?: boolean },
) {
  const offset = options?.offset ?? NAV_OFFSET_PX;
  const duration = options?.duration ?? 1.15;
  const immediate = options?.immediate ?? false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (lenisInstance && !reduce) {
    lenisInstance.scrollTo(target, { offset, duration, immediate });
    return;
  }

  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: reduce || immediate ? "auto" : "smooth" });
}
