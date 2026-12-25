import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

/** Legacy DAH bookmarks used /clubs#section before the club page moved to /clubs/dah. */
function rewriteLegacyClubsHashBookmark() {
  const { pathname, hash, search } = window.location;
  if ((pathname === "/clubs" || pathname === "/clubs/") && hash && hash !== "#") {
    window.history.replaceState(null, "", `/clubs/dah${search}${hash}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
}

if (typeof window !== "undefined") {
  rewriteLegacyClubsHashBookmark();
  window.addEventListener("hashchange", rewriteLegacyClubsHashBookmark);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
