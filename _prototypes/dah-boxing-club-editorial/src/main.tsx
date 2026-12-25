import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Legacy DAH bookmarks used /clubs#programs before the club page moved to /clubs/dah.
// Keep /clubs as the clubs discovery route; only rewrite hashed DAH section bookmarks.
if (typeof window !== "undefined") {
  const { pathname, hash, search } = window.location;
  if ((pathname === "/clubs" || pathname === "/clubs/") && hash && hash !== "#") {
    window.history.replaceState(null, "", `/clubs/dah${search}${hash}`);
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
