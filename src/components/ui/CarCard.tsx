import type { PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Car as CarIcon, MessageCircle, Star, Cog, Gauge } from 'lucide-react';
import { Button } from './Button';
import {
  type Car,
  categoryLabels,
  transmissionLabels,
} from '../../data/cars';
import { getCarWhatsAppLink } from '../../lib/whatsapp';

/** Fallback shown behind the photo if the image path fails to load. */
function CarImagePlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-light to-gray-border">
      <CarIcon className="h-16 w-16 text-red-primary/30" aria-hidden="true" />
    </div>
  );
}

export function CarCard({ car }: { car: Car }) {
  const reducedMotion = useReducedMotion();

  // Subtle parallax: image drifts a few px toward the pointer.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 150, damping: 20 });
  const y = useSpring(py, { stiffness: 150, damping: 20 });

  // Tracks the cursor: drives both the spotlight (CSS vars) and image parallax.
  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    el.style.setProperty('--mx', `${relX}px`);
    el.style.setProperty('--my', `${relY}px`);
    if (reducedMotion) return;
    px.set((relX / rect.width - 0.5) * 12);
    py.set((relY / rect.height - 0.5) * 12);
  };

  const resetParallax = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={resetParallax}
      className="card-spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/50 bg-white/70 shadow-elevation-2 backdrop-blur-md transition-[transform,box-shadow] duration-300 hover:shadow-elevation-3 motion-safe:hover:-translate-y-1.5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-light">
        {/* Fallback sits behind the photo; the <img> hides itself on error. */}
        <CarImagePlaceholder />
        <motion.img
          src={car.image}
          alt={car.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={reducedMotion ? undefined : { x, y }}
          whileHover={reducedMotion ? undefined : { scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          onError={(e) => {
            e.currentTarget.style.visibility = 'hidden';
          }}
        />

        {/* Featured badge */}
        {car.featured && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-yellow-accent px-2.5 py-1 text-xs font-semibold text-text-dark shadow-elevation-1">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            Destacado
          </span>
        )}

        {/* Highlight badge */}
        {car.highlight && (
          <span className="absolute right-3 top-3 rounded-full bg-green-success px-2.5 py-1 text-xs font-semibold text-white shadow-elevation-1">
            {car.highlight}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">{car.name}</h3>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-light px-2.5 py-1 text-xs font-medium text-text-body">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            {categoryLabels[car.category]}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-light px-2.5 py-1 text-xs font-medium text-text-body">
            <Cog className="h-3.5 w-3.5" aria-hidden="true" />
            {transmissionLabels[car.transmission]}
          </span>
        </div>

        <Button
          href={getCarWhatsAppLink(car.name)}
          size="md"
          className="mt-5 w-full group-hover:shadow-[0_10px_26px_-6px_rgba(211,47,47,0.6)] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-[1.03]"
          aria-label={`Consultar disponibilidad del ${car.name} por WhatsApp`}
        >
          <MessageCircle className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:rotate-12" aria-hidden="true" />
          Consultar en WhatsApp
        </Button>
      </div>
    </article>
  );
}
