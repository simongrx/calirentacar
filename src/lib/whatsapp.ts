// WhatsApp deep-link helpers. Every CTA on the page goes through here.

const PHONE = '573155374815';

// Company contact data (single source of truth for Navbar/Footer/CTAs).
export const CONTACT = {
  phonePrimary: '+57 315 537 4815',
  phonePrimaryHref: 'tel:+573155374815',
  phoneSecondary: '+57 301 217 3793',
  phoneSecondaryHref: 'tel:+573012173793',
  address: 'Carrera 83 B # 17-66, Barrio El Ingenio, Cali',
} as const;

// Default pre-filled message for generic CTAs (navbar, sticky button, footer).
export const DEFAULT_MESSAGE =
  'Hola Cali Rent a Car, quiero información para alquilar un auto.';

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${PHONE}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getCarWhatsAppLink(carName: string): string {
  return getWhatsAppLink(
    `Hola Cali Rent a Car, me interesa el ${carName}. ¿Está disponible?`
  );
}
