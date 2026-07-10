import { useCallback, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { useImageSequence } from '../../hooks/useImageSequence';
import { useIsMobile } from '../../hooks/useIsMobile';
import {
  heroFrameUrls,
  HERO_FRAME_COUNT,
  HERO_FRAME_WIDTH,
  HERO_FRAME_DISPLAY_HEIGHT,
} from '../../lib/heroFrames';
import { heroContent } from '../../data/content';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

// Marco (frame) sizing/styling shared by every layout.
const MARCO_WIDTH =
  'min(1600px, 94vw, calc((100vh - 5rem) * 0.9 * 2560 / 1153))';
const MARCO_CLASS =
  'rounded-[24px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-elevation-4 md:p-3';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
});

/**
 * Canvas that draws the hero frame matching the (already-remapped) scroll
 * progress. Frames are 2560x1440; we center-crop them to the 2560x1153 canvas.
 */
function HeroFrameSequence({ progress }: { progress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, loadedCount } = useImageSequence(heroFrameUrls);
  const reducedMotion = useReducedMotion();

  const draw = useCallback(
    (p: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;

      const clamped = Math.min(1, Math.max(0, p));
      const index = Math.round(clamped * (HERO_FRAME_COUNT - 1));

      // Fall back to the nearest already-loaded frame so scrubbing never gaps.
      let img: HTMLImageElement | undefined;
      for (let offset = 0; offset < HERO_FRAME_COUNT; offset += 1) {
        const before = images[index - offset];
        const after = images[index + offset];
        if (before?.complete && before.naturalWidth) {
          img = before;
          break;
        }
        if (after?.complete && after.naturalWidth) {
          img = after;
          break;
        }
      }
      if (!img) return;

      const targetAspect = canvas.width / canvas.height;
      const srcW = img.naturalWidth;
      const srcH = Math.min(img.naturalHeight, srcW / targetAspect);
      const srcY = (img.naturalHeight - srcH) / 2;
      ctx.drawImage(img, 0, srcY, srcW, srcH, 0, 0, canvas.width, canvas.height);
    },
    [images]
  );

  useMotionValueEvent(progress, 'change', (p) => {
    if (!reducedMotion) draw(p);
  });

  useEffect(() => {
    draw(reducedMotion ? 0 : progress.get());
  }, [loadedCount, reducedMotion, draw, progress]);

  return (
    <canvas
      ref={canvasRef}
      width={HERO_FRAME_WIDTH}
      height={HERO_FRAME_DISPLAY_HEIGHT}
      className="h-full w-full object-cover"
      role="img"
      aria-label="Recorrido de nuestra flota de autos"
    />
  );
}

function HeroHeader() {
  const reducedMotion = useReducedMotion();
  return (
    <>
      <motion.p
        className="mx-auto w-fit rounded-full bg-gray-light px-4 py-1.5 text-xs font-medium text-text-body md:text-sm"
        {...(reducedMotion ? {} : fadeUp(0))}
      >
        {heroContent.badge}
      </motion.p>

      <motion.h1
        className="mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-[80px]"
        {...(reducedMotion ? {} : fadeUp(0.1))}
      >
        {heroContent.headline}{' '}
        <span className="bg-gradient-to-r from-red-primary via-[#ff7a7a] to-red-primary bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:[animation:shine_3.5s_linear_infinite,glow-pulse_2.8s_ease-in-out_infinite]">
          {heroContent.headlineAccent}
        </span>
      </motion.h1>

      <motion.p
        className="mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base md:text-lg"
        {...(reducedMotion ? {} : fadeUp(0.2))}
      >
        {heroContent.subheadline}
      </motion.p>
    </>
  );
}

function HeroActions({
  size,
  className = '',
}: {
  size: 'sm' | 'lg';
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={`flex flex-row items-stretch justify-center gap-2 sm:gap-3 ${className}`}
      {...(reducedMotion ? {} : fadeUp(0.3))}
    >
      <Button
        href={getWhatsAppLink(DEFAULT_MESSAGE)}
        size={size}
        className="flex-1 sm:flex-none"
      >
        <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
        {heroContent.ctaPrimary}
      </Button>
      <Button
        href="#autos"
        variant="secondary"
        size={size}
        className="flex-1 sm:flex-none"
      >
        {heroContent.ctaSecondary}
      </Button>
    </motion.div>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Frames only advance once the marco is settling toward center (later scroll).
  const frameProgress = useTransform(
    scrollYProgress,
    [isMobile ? 0.12 : 0.5, 1],
    [0, 1]
  );
  // Marco choreography (desktop) / tilt (mobile).
  const rotate = useTransform(scrollYProgress, [0, 0.55], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.55], [1.02, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], ['0vh', '-62vh']);
  const marcoY = useTransform(scrollYProgress, [0, 0.55], ['44vh', '0vh']);

  const frames = <HeroFrameSequence progress={frameProgress} />;

  const marcoInner = (
    <div className="aspect-[2560/1153] w-full overflow-hidden rounded-[16px] bg-black">
      {frames}
    </div>
  );

  // Reduced motion — static column, no pinning or scrubbing.
  if (reducedMotion) {
    return (
      <section id="inicio">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center">
          <HeroHeader />
          <div className={`mx-auto ${MARCO_CLASS}`} style={{ width: MARCO_WIDTH }}>
            {marcoInner}
          </div>
          <HeroActions size="lg" />
        </div>
      </section>
    );
  }

  // Mobile — pinned single column: header, marco (between subtitle and buttons),
  // then compact side-by-side buttons. Frames scrub as you scroll.
  if (isMobile) {
    return (
      <section id="inicio">
        <div ref={containerRef} className="relative h-[200vh]">
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col items-center justify-center gap-5 overflow-hidden px-4 text-center">
            <HeroHeader />
            <div style={{ perspective: '1000px' }}>
              <motion.div
                className={`mx-auto ${MARCO_CLASS}`}
                style={{
                  width: MARCO_WIDTH,
                  rotateX: rotate,
                  scale,
                  transformOrigin: 'center bottom',
                }}
              >
                {marcoInner}
              </motion.div>
            </div>
            <HeroActions size="sm" className="w-full max-w-sm" />
          </div>
        </div>
      </section>
    );
  }

  // Desktop — title starts high (below the navbar) then lifts away; the marco
  // peeks from below and rises to center with a 3D tilt.
  return (
    <section id="inicio">
      <div ref={containerRef} className="relative h-[250vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden md:top-20 md:h-[calc(100vh-5rem)]">
          {/* Title layer */}
          <motion.div
            className="absolute inset-x-0 top-0 flex flex-col items-center px-4 pt-[7vh] text-center"
            style={{ y: titleY }}
          >
            <div className="w-full max-w-3xl">
              <HeroHeader />
              <HeroActions size="lg" className="mt-6" />
            </div>
          </motion.div>

          {/* Marco layer — perspective on this direct parent drives the 3D tilt. */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center px-4"
            style={{ y: marcoY, perspective: '1200px' }}
          >
            <motion.div
              className={MARCO_CLASS}
              style={{
                width: MARCO_WIDTH,
                rotateX: rotate,
                scale,
                transformOrigin: 'center bottom',
              }}
            >
              {marcoInner}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
