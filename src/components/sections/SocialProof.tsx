import { useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ParticleTextEffect } from '../ui/interactive-text-particle';
import { stats, socialProofHeading, type Stat } from '../../data/content';

// Big black particle title that fills the container width. Falls back to a
// plain heading under reduced motion, and only mounts once scrolled into view.
function SocialProofTitle() {
  const reducedMotion = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: '200px 0px',
  });

  return (
    <div
      ref={ref}
      className="mx-auto h-[150px] w-full max-w-6xl px-4 sm:h-[200px] md:h-[280px]"
    >
      {reducedMotion ? (
        <h2 className="flex h-full items-center justify-center text-center text-4xl font-bold leading-[1.05] text-text-dark sm:text-5xl md:text-6xl lg:text-7xl">
          {socialProofHeading.title}
        </h2>
      ) : (
        <>
          <h2 className="sr-only">{socialProofHeading.title}</h2>
          {inView && (
            <ParticleTextEffect
              text={socialProofHeading.title}
              colors={['111111']}
              particleDensity={5}
              particleSize={2.6}
            />
          )}
        </>
      )}
    </div>
  );
}

const statValue = (s: Stat) =>
  s.display ?? `${s.prefix ?? ''}${s.number ?? ''}${s.suffix ?? ''}`;

function MarqueeItem({ stat }: { stat: Stat }) {
  const Icon = stat.icon;
  return (
    <div className="flex items-center gap-4 px-8">
      <Icon className="h-8 w-8 shrink-0 text-white/70" aria-hidden="true" />
      <div className="flex items-baseline gap-2 whitespace-nowrap">
        <span className="font-heading text-3xl font-bold md:text-4xl">
          {statValue(stat)}
        </span>
        <span className="text-sm font-medium text-white/90 md:text-base">
          {stat.label}
        </span>
      </div>
      <span className="ml-4 text-xl text-white/25" aria-hidden="true">
        ◆
      </span>
    </div>
  );
}

// One repeated set (wide enough to exceed the viewport on its own so the
// -50% translate loops seamlessly).
function MarqueeSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0" aria-hidden={ariaHidden || undefined}>
      {[...stats, ...stats].map((stat, i) => (
        <MarqueeItem key={`${stat.label}-${i}`} stat={stat} />
      ))}
    </div>
  );
}

function StatsMarquee() {
  return (
    <div className="w-full overflow-hidden bg-red-primary py-5 text-white shadow-elevation-2 md:py-6">
      <div className="flex w-max motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused]">
        <MarqueeSet />
        <MarqueeSet ariaHidden />
      </div>
    </div>
  );
}

export function SocialProof() {
  return (
    <section className="py-16 md:py-24">
      <SocialProofTitle />
      <div className="mt-10 md:mt-14">
        <StatsMarquee />
      </div>
    </section>
  );
}
