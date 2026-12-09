import { useEffect, useState } from "react";

function currentPath(): string {
  if (typeof window === "undefined") return "/";
  return window.location.pathname || "/";
}

/** Minimal History API pathname subscription — no router dependency. */
export function usePathname(): string {
  const [pathname, setPathname] = useState(currentPath);

  useEffect(() => {
    const sync = () => setPathname(currentPath());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  return pathname;
}

export function navigate(to: string, replace = false): void {
  const url = new URL(to, window.location.origin);
  if (replace) {
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  } else {
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }
  window.dispatchEvent(new PopStateEvent("popstate"));
}
