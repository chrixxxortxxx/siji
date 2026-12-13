import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to `#section` targets after navigation, or to the top on a new page. */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    // Wait a frame so the target page has rendered.
    const id = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash]);

  return null;
}
