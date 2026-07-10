import { SectionHeading } from '../ui/SectionHeading';
import { StarRating } from '../ui/StarRating';
import { testimonials, type Testimonial } from '../../data/testimonials';
import { testimonialsHeading } from '../../data/content';

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="mx-3 w-[300px] shrink-0 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-elevation-2 backdrop-blur-md sm:w-[360px]">
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-primary to-red-darker font-heading text-lg font-bold text-white"
          aria-hidden="true"
        >
          {t.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <figcaption className="truncate font-semibold text-white">
            {t.name}
          </figcaption>
          <StarRating rating={t.rating} className="mt-0.5" />
        </div>
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-white/70">
        “{t.quote}”
      </blockquote>
    </figure>
  );
}

// One repeated set, wide enough to exceed the viewport so translateX -50% loops
// seamlessly (same technique as the stats marquee).
function TestimonialSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0" aria-hidden={ariaHidden || undefined}>
      {[...testimonials, ...testimonials].map((t, i) => (
        <TestimonialCard key={`${t.id}-${i}`} t={t} />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative my-12 overflow-hidden py-20 md:my-20 md:py-28">
      {/* Background image + contrast overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/fondotest.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="relative">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading
            light
            title={testimonialsHeading.title}
            subtitle={testimonialsHeading.subtitle}
          />
        </div>

        {/* Full-bleed looping marquee of testimonial cards */}
        <div className="mt-12 flex w-full overflow-hidden">
          <div className="flex w-max motion-safe:animate-marquee motion-safe:[animation-duration:55s] motion-safe:hover:[animation-play-state:paused]">
            <TestimonialSet />
            <TestimonialSet ariaHidden />
          </div>
        </div>
      </div>
    </section>
  );
}
