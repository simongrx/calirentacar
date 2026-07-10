// Editable page copy. Placeholder text — final copy comes from the client
// meeting. Keep all user-facing strings here, never hardcoded in JSX.

import type { LucideIcon } from 'lucide-react';
import {
  Wallet,
  Car,
  MessageCircle,
  Award,
  Clock,
  Users,
  KeyRound,
} from 'lucide-react';

export interface HeroContent {
  badge: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export const heroContent: HeroContent = {
  badge: 'Más de 10 años alquilando autos en Cali',
  headline: 'Renta el auto que necesitas,',
  headlineAccent: 'hoy mismo',
  subheadline:
    'Flota completa y precios accesibles. Escríbenos por WhatsApp y coordina tu alquiler con atención directa, sin complicaciones.',
  ctaPrimary: 'Reservar por WhatsApp',
  ctaSecondary: 'Ver autos disponibles',
};

// --- Value Props ---

export interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const valuePropsHeading = {
  title: '¿Por qué rentar con nosotros?',
  subtitle:
    'Más de una década haciendo que alquilar un auto en Cali sea simple y cercano.',
};

export const valueProps: ValueProp[] = [
  {
    icon: Wallet,
    title: 'Precios accesibles',
    description:
      'Tarifas justas y claras para que rentar sea fácil, sin sorpresas ni letra pequeña.',
  },
  {
    icon: Car,
    title: 'Flota completa y moderna',
    description:
      'Desde económicos hasta SUV y premium. El auto ideal para cada plan y presupuesto.',
  },
  {
    icon: MessageCircle,
    title: 'Atención directa por WhatsApp',
    description:
      'Hablas con una persona real que coordina todo contigo, cuando lo necesites.',
  },
];

// --- Social Proof (stats) ---
// `number` triggers an animated counter; use `display` for qualitative text
// (no invented figures — see CLAUDE.md content rules).

export interface Stat {
  icon: LucideIcon;
  number?: number;
  prefix?: string;
  suffix?: string;
  display?: string;
  label: string;
}

export const socialProofHeading = {
  title: 'Una trayectoria que te respalda',
  subtitle:
    'Años de experiencia y disponibilidad cuando más lo necesitas.',
};

export const stats: Stat[] = [
  { icon: Award, number: 10, prefix: '+', label: 'Años de experiencia' },
  { icon: Car, display: 'Moderna', label: 'Flota completa y variada' },
  { icon: Clock, number: 24, suffix: '/7', label: 'Disponibilidad' },
  { icon: Users, display: 'Miles', label: 'Clientes satisfechos' },
];

// --- How It Works (3 steps) ---

export interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const howItWorksHeading = {
  title: 'Rentar con nosotros es así de simple',
  subtitle: 'En tres pasos estás rodando por Cali.',
};

export const steps: Step[] = [
  {
    icon: Car,
    title: 'Elige tu auto',
    description:
      'Explora nuestra flota y encuentra el auto ideal para tu plan y presupuesto.',
  },
  {
    icon: MessageCircle,
    title: 'Consulta por WhatsApp',
    description:
      'Escríbenos y coordinamos disponibilidad, fechas y todo lo que necesites.',
  },
  {
    icon: KeyRound,
    title: '¡Listo a rodar!',
    description:
      'Recoge tu auto y disfruta la ciudad con la tranquilidad de un buen servicio.',
  },
];

export const howItWorksCta = 'Empieza tu reserva por WhatsApp';

// --- Testimonials heading ---

export const testimonialsHeading = {
  title: 'Lo que dicen nuestros clientes',
  subtitle: 'Experiencias reales de quienes ya rentaron con nosotros.',
};

// --- Requirements (accordion groups) ---
// Placeholder requirements — confirmed with client later. Kept general.

export interface RequirementGroup {
  title: string;
  items: string[];
}

export const requirementsHeading = {
  title: 'Requisitos para alquilar',
  subtitle: 'Un proceso simple, sin fricción. Estos son los básicos.',
};

export const requirements: RequirementGroup[] = [
  {
    title: 'Persona Natural',
    items: [
      'Cédula de ciudadanía o documento de identidad vigente',
      'Licencia de conducción vigente',
      'Medio de pago a tu nombre',
    ],
  },
  {
    title: 'Empresa',
    items: [
      'Documentos de la empresa (RUT y Cámara de Comercio)',
      'Documento de identidad del conductor autorizado',
      'Licencia de conducción vigente del conductor',
      'Medio de pago empresarial',
    ],
  },
];

export const requirementsNote =
  '¿Tienes dudas con algún requisito? Escríbenos por WhatsApp y te guiamos paso a paso.';

// --- FAQ heading ---

export const faqHeading = {
  title: 'Preguntas frecuentes',
  subtitle: 'Resolvemos lo esencial. Si te queda una duda, escríbenos.',
};

export const faqCtaText = '¿No está tu pregunta? Escríbenos por WhatsApp';

// --- Final CTA ---

export const finalCta = {
  title: 'Tu próximo auto está a un mensaje de distancia',
  subtitle:
    'Escríbenos por WhatsApp y coordina tu alquiler hoy mismo, con atención directa y sin complicaciones.',
  button: 'Reservar por WhatsApp',
  callLabel: 'O llámanos directamente',
};
