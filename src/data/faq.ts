// FAQ content. Answers stay general (no invented prices or times) and each
// closes inviting the user to WhatsApp. Final copy confirmed with client later.

export interface FAQItem {
  question: string;
  answer: string;
}

export const faq: FAQItem[] = [
  {
    question: '¿Qué necesito para alquilar un auto?',
    answer:
      'Es un proceso sencillo con los documentos básicos de identidad y conducción. Escríbenos por WhatsApp y te indicamos exactamente qué necesitas según tu caso.',
  },
  {
    question: '¿Cómo reservo un auto?',
    answer:
      'Elige el auto que te guste y escríbenos por WhatsApp. Coordinamos disponibilidad, fechas y la entrega contigo, todo de forma directa.',
  },
  {
    question: '¿Puedo alquilar por varios días o semanas?',
    answer:
      'Sí, manejamos distintos periodos de alquiler según tu necesidad. Cuéntanos tu plan por WhatsApp y te armamos la mejor opción.',
  },
  {
    question: '¿Los autos están asegurados?',
    answer:
      'Trabajamos para que rentes con tranquilidad. Escríbenos por WhatsApp y te explicamos las condiciones de cobertura de cada vehículo.',
  },
  {
    question: '¿Tienen autos automáticos y mecánicos?',
    answer:
      'Sí, nuestra flota incluye opciones automáticas y mecánicas, desde económicos hasta SUV y premium. Consúltanos por WhatsApp cuál se ajusta mejor a ti.',
  },
  {
    question: '¿Atienden fuera del horario habitual?',
    answer:
      'Buscamos estar disponibles cuando nos necesites. Escríbenos por WhatsApp y coordinamos según tu horario.',
  },
];
