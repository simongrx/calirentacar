// Generic placeholder testimonials. Real testimonials (the company has many)
// get integrated later — keep these general, no invented specifics.

export interface Testimonial {
  id: string;
  name: string;
  rating: number; // 1-5
  quote: string;
  avatar?: string; // optional image path
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Andrés M.',
    rating: 5,
    quote:
      'La atención por WhatsApp fue rápida y clara. Coordinamos todo sin complicaciones y el auto estaba impecable.',
  },
  {
    id: 't2',
    name: 'Carolina R.',
    rating: 5,
    quote:
      'Precios muy accesibles y trato cercano. Se nota la experiencia; volvería a rentar con ellos sin dudarlo.',
  },
  {
    id: 't3',
    name: 'Julián T.',
    rating: 5,
    quote:
      'Excelente servicio de principio a fin. Resolvieron todas mis dudas y el proceso fue súper sencillo.',
  },
  {
    id: 't4',
    name: 'Daniela P.',
    rating: 5,
    quote:
      'Encontré justo el auto que necesitaba para mi viaje. Atención humana y disponibilidad cuando la necesité.',
  },
];
