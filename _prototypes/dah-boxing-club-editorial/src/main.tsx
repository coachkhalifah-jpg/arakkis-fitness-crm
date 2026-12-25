import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { scrollToTarget } from "./lib/scrollTo";
import "./styles.css";

function scrollLegacyHashWhenReady(hash: string, attempt = 0) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;
  if (document.getElementById(id)) {
    scrollToTarget(hash, { immediate: true });
    return;
  }
  if (attempt >= 30) return;
  window.setTimeout(() => scrollLegacyHashWhenReady(hash, attempt + 1), 50);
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
