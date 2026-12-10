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

export function navigate(href: string) {
  if (href.startsWith("http") || href.startsWith("mailto:")) {
    window.location.href = href;
    return;
  }
  const url = new URL(href, window.location.origin);
  if (url.origin === window.location.origin) {
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo(0, 0);
    return;
  }
  window.location.href = href;
}
