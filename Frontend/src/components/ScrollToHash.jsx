import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// How long to keep looking for the target element (ms).
// Covers the first render after a route change or a fresh page load.
const MAX_WAIT_MS = 3000;

/**
 * React Router changes the URL for "/#about" but never scrolls to it.
 * This component does the scrolling after React has rendered the page.
 * Mount it once inside <BrowserRouter>, outside <Routes>.
 */
const ScrollToHash = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) return;

    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // keep the raw value if the hash is malformed
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startedAt = performance.now();
    let frame;

    const tryScroll = () => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }

      if (performance.now() - startedAt < MAX_WAIT_MS) {
        frame = requestAnimationFrame(tryScroll);
      }
    };

    frame = requestAnimationFrame(tryScroll);

    return () => cancelAnimationFrame(frame);
    // `key` changes on every navigation, so clicking the same
    // link twice scrolls again.
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToHash;