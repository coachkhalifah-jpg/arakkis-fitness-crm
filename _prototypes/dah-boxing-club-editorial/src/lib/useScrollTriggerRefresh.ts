import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Re-measure ScrollTriggers after layout shifts above scrub sections
 * (e.g. single ↔ multi program toggle, details expand).
 * Debounced so Culture pin / SplitText setup isn’t fighting a refresh storm.
 */
export function useScrollTriggerRefresh(layoutKey: string | number, observeId = "programs") {
  useEffect(() => {
    let frame = 0;
    let t1 = 0;
    let t2 = 0;
    let debounce = 0;

    const refresh = () => ScrollTrigger.refresh();
    const refreshSoon = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(refresh, 100);
    };

    frame = requestAnimationFrame(() => {
      refresh();
      t1 = window.setTimeout(refresh, 180);
      t2 = window.setTimeout(refresh, 500);
    });

    document.fonts?.ready?.then(refreshSoon).catch(() => {});

    const el = document.getElementById(observeId);
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            refreshSoon();
          })
        : null;
    if (el && ro) ro.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(debounce);
      ro?.disconnect();
    };
  }, [layoutKey, observeId]);
}
