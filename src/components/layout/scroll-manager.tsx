import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

/**
 * Scrolls to hash targets and moves keyboard/screen-reader focus to the new
 * content after client-side navigation, which browsers don't do for SPAs.
 */
export function ScrollManager({ mainId }: { mainId: string }) {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const skipFocus = isFirstRender.current;
    isFirstRender.current = false;

    const frame = requestAnimationFrame(() => {
      const target =
        hash ?
          document.getElementById(decodeURIComponent(hash.slice(1)))
        : null;
      if (target) {
        target.scrollIntoView();
        if (!skipFocus) target.focus({ preventScroll: true });
        return;
      }
      window.scrollTo({ top: 0 });
      if (!skipFocus)
        document.getElementById(mainId)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, mainId]);

  return null;
}
