import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { CarCard } from '../ui/CarCard';
import {
  cars,
  categoryLabels,
  transmissionLabels,
  type Car,
} from '../../data/cars';
import { getWhatsAppLink } from '../../lib/whatsapp';

type CategoryFilter = Car['category'] | 'todos';
type TransmissionFilter = Car['transmission'] | 'todas';

// Filter options built from the label maps so they stay in sync with the data.
const categoryOptions: { value: CategoryFilter; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  ...(Object.entries(categoryLabels) as [Car['category'], string][]).map(
    ([value, label]) => ({ value, label })
  ),
];

const transmissionOptions: { value: TransmissionFilter; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  ...(Object.entries(transmissionLabels) as [Car['transmission'], string][]).map(
    ([value, label]) => ({ value, label })
  ),
];

interface ChipProps {
  active: boolean;
  onClick: () => void;
  children: string;
}

function Chip({ active, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
        active
          ? 'bg-red-primary text-white shadow-elevation-1'
          : 'bg-white text-text-body border border-gray-border hover:border-red-primary hover:text-red-primary'
      }`}
    >
      {children}
    </button>
  );
}

export function CarCatalog() {
  const [category, setCategory] = useState<CategoryFilter>('todos');
  const [transmission, setTransmission] = useState<TransmissionFilter>('todas');
  const reducedMotion = useReducedMotion();

  const filtered = useMemo(
    () =>
      cars.filter(
        (car) =>
          (category === 'todos' || car.category === category) &&
          (transmission === 'todas' || car.transmission === transmission)
      ),
    [category, transmission]
  );

  return (
    <section id="autos" className="scroll-mt-20 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Nuestra flota"
          subtitle="Encuentra el auto ideal y consúltalo directo por WhatsApp."
        />

        {/* Filters */}
        <div className="mt-10 space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-body/60">
              Categoría
            </p>
            <div className="flex flex-wrap gap-2">
              {categoryOptions.map((opt) => (
                <Chip
                  key={opt.value}
                  active={category === opt.value}
                  onClick={() => setCategory(opt.value)}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-body/60">
              Transmisión
            </p>
            <div className="flex flex-wrap gap-2">
              {transmissionOptions.map((opt) => (
                <Chip
                  key={opt.value}
                  active={transmission === opt.value}
                  onClick={() => setTransmission(opt.value)}
                >
                  {opt.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <motion.ul
            layout={!reducedMotion}
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((car) => (
              <motion.li
                key={car.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <CarCard car={car} />
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <div className="mt-12 flex flex-col items-center text-center">
            <p className="text-lg font-medium">
              No encontramos autos con esos filtros.
            </p>
            <p className="mt-1 text-text-body">
              Escríbenos y te ayudamos a encontrar el vehículo que necesitas.
            </p>
            <Button
              href={getWhatsAppLink(
                'Hola Cali Rent a Car, busco un auto con características específicas. ¿Me pueden ayudar?'
              )}
              size="md"
              className="mt-5"
            >
              Escríbenos por WhatsApp
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
