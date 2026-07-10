import type { RefObject } from 'react';
import { useScroll, type MotionValue } from 'framer-motion';

/**
 * Scroll progress (0 → 1) through a tall wrapper element.
 * The hero pins its content with `position: sticky` while this progress
 * drives the car image transforms — native scroll is never blocked.
 */
export function useScrollScrub(
  target: RefObject<HTMLElement>
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target,
    offset: ['start start', 'end end'],
  });
  return scrollYProgress;
}
