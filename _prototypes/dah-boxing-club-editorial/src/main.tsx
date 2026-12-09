import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Support CRM-style bookmarks like /clubs#programs on this SPA.
if (typeof window !== "undefined") {
  const { pathname, hash, search } = window.location;
  if (pathname === "/clubs" || pathname === "/clubs/") {
    const nextHash = hash && hash !== "#" ? hash : "#programs";
    window.history.replaceState(null, "", `/${search}${nextHash}`);
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
