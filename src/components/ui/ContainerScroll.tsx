import { useRef, type ReactNode } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

interface ContainerScrollProps {
  titleComponent: ReactNode;
  /** Receives the section scroll progress (0→1) so the content can scrub. */
  children: (progress: MotionValue<number>) => ReactNode;
}

// Marco width: large (40% bigger than before), but capped so its aspect-locked
// height still fits the pinned pane when it settles centered.
const MARCO_WIDTH = 'min(1600px, 94vw, calc((100vh - 5rem) * 0.9 * 2560 / 1153))';

const marcoClass =
  'rounded-[24px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-elevation-4 md:p-3';

/**
 * Scroll-reveal hero container (adapted from Aceternity's ContainerScroll for
 * Vite). Over ~1.5 screens of scroll: the title starts roughly centered with the
 * framed "marco" peeking from below; as the user scrolls the title lifts away
 * and the marco rises to center while its contents scrub and it tilts flat.
 */
export function ContainerScroll({
  titleComponent,
  children,
}: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const rotate = useTransform(scrollYProgress, [0, 0.5], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.02, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.85], ['0vh', '-55vh']);
  const marcoY = useTransform(scrollYProgress, [0, 1], ['60vh', '0vh']);

  // Static, non-pinned fallback for reduced motion: title above marco.
  if (reducedMotion) {
    return (
      <div className="flex flex-col items-center gap-8 px-4 py-16 md:py-24">
        <div className="w-full max-w-3xl text-center">{titleComponent}</div>
        <div className={`mx-auto ${marcoClass}`} style={{ width: MARCO_WIDTH }}>
          <div className="aspect-[2560/1153] w-full overflow-hidden rounded-[16px] bg-black">
            {children(scrollYProgress)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[250vh]">
      <div
        className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden md:top-20 md:h-[calc(100vh-5rem)]"
        style={{ perspective: '1200px' }}
      >
        {/* Title layer — starts centered, lifts up and out on scroll. */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center px-4"
          style={{ y: titleY }}
        >
          <div className="w-full max-w-3xl text-center">{titleComponent}</div>
        </motion.div>

        {/* Marco layer — starts peeking from below, rises to center. */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center px-4"
          style={{ y: marcoY }}
        >
          <motion.div
            className={marcoClass}
            style={{
              width: MARCO_WIDTH,
              rotateX: rotate,
              scale,
              transformOrigin: 'center bottom',
            }}
          >
            <div className="aspect-[2560/1153] w-full overflow-hidden rounded-[16px] bg-black">
              {children(scrollYProgress)}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
