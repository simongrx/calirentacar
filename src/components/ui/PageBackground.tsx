import { useEffect } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

const GRID_SIZE = 40;
const SCROLL_SPEED = 0.5;

function GridPattern({
  offsetX,
  offsetY,
  id,
}: {
  offsetX: MotionValue<number>;
  offsetY: MotionValue<number>;
  id: string;
}) {
  return (
    <svg className="h-full w-full">
      <defs>
        <motion.pattern
          id={id}
          width={GRID_SIZE}
          height={GRID_SIZE}
          patternUnits="userSpaceOnUse"
          x={offsetX}
          y={offsetY}
        >
          <path
            d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`}
            fill="none"
            stroke="#D32F2F"
            strokeWidth="1"
          />
        </motion.pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Fixed, page-wide animated backdrop: an infinitely scrolling grid, a
 * cursor-revealed grid layer, and two red shader blobs (light + dark tones).
 * Sits behind all content (-z-10) and never captures pointer events.
 */
export function PageBackground() {
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  useAnimationFrame(() => {
    if (reducedMotion) return;
    offsetX.set((offsetX.get() + SCROLL_SPEED) % GRID_SIZE);
    offsetY.set((offsetY.get() + SCROLL_SPEED) % GRID_SIZE);
  });

  const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base grid */}
      <div className="absolute inset-0 opacity-[0.06]">
        <GridPattern offsetX={offsetX} offsetY={offsetY} id="grid-base" />
      </div>

      {/* Cursor-revealed grid */}
      <motion.div
        className="absolute inset-0 opacity-25"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <GridPattern offsetX={offsetX} offsetY={offsetY} id="grid-reveal" />
      </motion.div>

      {/* Red shader blobs — two tones (light + dark), intensified. */}
      <div className="absolute inset-0">
        <div
          className="absolute right-[-15%] top-[-15%] h-[45%] w-[45%] rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(255, 92, 92, 0.5)' }}
        />
        <div
          className="absolute bottom-[-20%] left-[-15%] h-[48%] w-[48%] rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(139, 0, 0, 0.5)' }}
        />
        <div
          className="absolute right-[8%] top-[-8%] h-[22%] w-[22%] rounded-full blur-[100px]"
          style={{ backgroundColor: 'rgba(211, 47, 47, 0.4)' }}
        />
      </div>
    </div>
  );
}
