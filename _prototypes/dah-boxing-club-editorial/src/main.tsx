import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { scrollToTarget } from "./lib/scrollTo";
import "./styles.css";

let legacyHashScrollToken = 0;

const SCROLL_INTENT_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
  "Spacebar",
]);

function hashScrollTarget(hash: string): HTMLElement | null {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = document.getElementById(id);
  if (!el) return null;
  const spacer = el.closest(".pin-spacer");
  return spacer instanceof HTMLElement ? spacer : el;
}

function scrollLegacyHashTarget(hash: string) {
  const target = hashScrollTarget(hash);
  if (!target) return;
  scrollToTarget(target, { immediate: true });
}

function watchLegacyHashUserScroll(token: number) {
  const stop = () => {
    if (token !== legacyHashScrollToken) return;
    legacyHashScrollToken += 1;
    cleanup();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (SCROLL_INTENT_KEYS.has(event.key)) stop();
  };
  const cleanup = () => {
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchmove", stop);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", onKeyDown);
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchmove", stop, { passive: true });
  window.addEventListener("pointerdown", stop);
  window.addEventListener("keydown", onKeyDown);
  window.setTimeout(cleanup, 1200);
}

function realignLegacyHashAfterPinLayout(hash: string, token: number) {
  const realign = () => {
    if (token !== legacyHashScrollToken) return;
    if (window.location.hash !== hash) return;
    if (!hashScrollTarget(hash)) return;
    scrollLegacyHashTarget(hash);
  };

  const afterLayout = () => {
    requestAnimationFrame(() => {
      realign();
      // Culture/Challenge pins boot after fonts.ready; Lenis refreshes again at 250/800ms.
      window.setTimeout(realign, 300);
      window.setTimeout(realign, 900);
    });
  };

  watchLegacyHashUserScroll(token);

  const fontsReady = document.fonts?.ready;
  if (fontsReady && typeof fontsReady.then === "function") {
    fontsReady.then(afterLayout).catch(afterLayout);
  } else {
    afterLayout();
  }
}

function scrollLegacyHashWhenReady(hash: string, attempt = 0, token = ++legacyHashScrollToken) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id || token !== legacyHashScrollToken) return;
  if (document.getElementById(id)) {
    scrollLegacyHashTarget(hash);
    realignLegacyHashAfterPinLayout(hash, token);
    return;
  }
  if (attempt >= 30) return;
  window.setTimeout(() => scrollLegacyHashWhenReady(hash, attempt + 1, token), 50);
}

/** Legacy DAH bookmarks used /clubs#section before the club page moved to /clubs/dah. */
function rewriteLegacyClubsHashBookmark() {
  const { pathname, hash, search } = window.location;
  if ((pathname === "/clubs" || pathname === "/clubs/") && hash && hash !== "#") {
    window.history.replaceState(null, "", `/clubs/dah${search}${hash}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
    scrollLegacyHashWhenReady(hash);
  }
}

if (typeof window !== "undefined") {
  rewriteLegacyClubsHashBookmark();
  window.addEventListener("hashchange", rewriteLegacyClubsHashBookmark);
  if (window.location.pathname.replace(/\/+$/, "") === "/clubs/dah" && window.location.hash) {
    scrollLegacyHashWhenReady(window.location.hash);
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
