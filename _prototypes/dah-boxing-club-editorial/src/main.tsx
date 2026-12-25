import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { scrollToTarget } from "./lib/scrollTo";
import "./styles.css";

let legacyHashScrollToken = 0;

function realignLegacyHashAfterPinLayout(hash: string, token: number) {
  const realign = () => {
    if (token !== legacyHashScrollToken) return;
    if (window.location.hash !== hash) return;
    if (!document.getElementById(decodeURIComponent(hash.replace(/^#/, "")))) return;
    scrollToTarget(hash, { immediate: true });
  };

  const afterLayout = () => {
    requestAnimationFrame(() => {
      realign();
      // Culture/Challenge pins boot after fonts.ready; Lenis refreshes again at 250/800ms.
      window.setTimeout(realign, 300);
      window.setTimeout(realign, 900);
    });
  };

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
    scrollToTarget(hash, { immediate: true });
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
