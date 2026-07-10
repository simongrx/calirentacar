import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { CONTACT, DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

const FOOTER_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Autos', href: '#autos' },
  { label: 'Requisitos', href: '#requisitos' },
  { label: 'FAQ', href: '#faq' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-text-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6 md:py-16">
        {/* Brand */}
        <div>
          <img
            src="/logo.png"
            alt="Cali Rent a Car"
            className="h-20 w-auto rounded-xl bg-white p-2.5"
          />
          <p className="mt-3 text-sm leading-relaxed text-gray-border">
            Más de una década alquilando autos en Cali con atención directa y
            precios accesibles.
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label="Enlaces rápidos">
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Enlaces
          </h3>
          <ul className="mt-4 space-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-gray-border transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-border">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-primary" aria-hidden="true" />
              <span>{CONTACT.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-red-primary" aria-hidden="true" />
              <span>
                <a href={CONTACT.phonePrimaryHref} className="hover:text-white">
                  {CONTACT.phonePrimary}
                </a>
                {' / '}
                <a href={CONTACT.phoneSecondaryHref} className="hover:text-white">
                  {CONTACT.phoneSecondary}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-primary" aria-hidden="true" />
              <a
                href={getWhatsAppLink(DEFAULT_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Escríbenos por WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-gray-border md:px-6">
          © {year} Cali Rent a Car. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
