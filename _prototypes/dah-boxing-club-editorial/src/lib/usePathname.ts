import { useEffect, useState } from "react";

/** Lightweight pathname for SPA prototype routing (no react-router). */
export function usePathname(): string {
  const [path, setPath] = useState(() =>
    typeof window === "undefined" ? "/" : window.location.pathname,
  );

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return path;
}

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function navigate(href: string) {
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    window.location.href = href;
    return;
  }

  const url = new URL(href, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = href;
    return;
  }

  const nextPath = url.pathname || "/";
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const targetPath = nextPath.replace(/\/+$/, "") || "/";
  const next = `${nextPath}${url.search}${url.hash}`;

  window.history.pushState({}, "", next);
  window.dispatchEvent(new PopStateEvent("popstate"));

  if (url.hash) {
    // Allow route swap to paint before scrolling to in-page anchors.
    const delay = currentPath === targetPath ? 0 : 40;
    window.setTimeout(() => scrollToHash(url.hash), delay);
    return;
  }

  window.scrollTo(0, 0);
}
