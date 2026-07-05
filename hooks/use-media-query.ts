import { useEffect, useState } from "react";

/**
 * Tracks whether a CSS media query currently matches, e.g.
 * `useMediaQuery("(min-width: 768px)")`. Safe for SSR: returns `false`
 * until mounted in the browser.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = () => setMatches(mediaQueryList.matches);

    listener();
    mediaQueryList.addEventListener("change", listener);
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
