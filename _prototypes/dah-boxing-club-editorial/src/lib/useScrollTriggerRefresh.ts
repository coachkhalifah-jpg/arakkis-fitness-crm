import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Re-measure ScrollTriggers after layout shifts above scrub sections
 * (e.g. single ↔ multi program toggle, details expand).
 */
export function useScrollTriggerRefresh(
  layoutKey: string | number,
  observeId = "programs",
) {
  useEffect(() => {
    let frame = 0;
    let t1 = 0;
    let t2 = 0;

    const refresh = () => ScrollTrigger.refresh();

    frame = requestAnimationFrame(() => {
      refresh();
      t1 = window.setTimeout(refresh, 120);
      t2 = window.setTimeout(refresh, 400);
    });

    const el = document.getElementById(observeId);
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            refresh();
          })
        : null;
    if (el && ro) ro.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro?.disconnect();
    };
  }, [layoutKey, observeId]);
}
