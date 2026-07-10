import { useEffect, useState } from 'react';

interface ScrollState {
  direction: 'up' | 'down';
  isAtTop: boolean;
}

/**
 * Tracks scroll direction and whether the page is near the top.
 * Used by the Navbar to hide on scroll down and reappear on scroll up.
 */
export function useScrollDirection(threshold = 8, topOffset = 80): ScrollState {
  const [state, setState] = useState<ScrollState>({
    direction: 'up',
    isAtTop: true,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const isAtTop = y <= topOffset;
      if (Math.abs(y - lastY) >= threshold) {
        const direction = y > lastY ? 'down' : 'up';
        lastY = y;
        setState((prev) =>
          prev.direction !== direction || prev.isAtTop !== isAtTop
            ? { direction, isAtTop }
            : prev
        );
      } else {
        setState((prev) =>
          prev.isAtTop !== isAtTop ? { ...prev, isAtTop } : prev
        );
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold, topOffset]);

  return state;
}
