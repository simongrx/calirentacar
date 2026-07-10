import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

// Anchor links to page sections (ids live in App.tsx / section components).
const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Autos', href: '#autos' },
  { label: 'Requisitos', href: '#requisitos' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { direction, isAtTop } = useScrollDirection();
  const reducedMotion = useReducedMotion();

  // Hide on scroll down (past the top), reappear on scroll up.
  // Never hide while the mobile menu is open.
  const hidden = direction === 'down' && !isAtTop && !menuOpen;

  return (
    <motion.header
      className="sticky top-0 z-40 bg-white shadow-elevation-1"
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={
        reducedMotion ? { duration: 0 } : { duration: 0.3, ease: 'easeInOut' }
      }
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-20 md:px-6"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <a href="#inicio" className="flex items-center" aria-label="Cali Rent a Car, ir al inicio">
          <img src="/logo.png" alt="Cali Rent a Car" className="h-11 w-auto md:h-12" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-text-body transition-colors duration-200 hover:text-red-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button href={getWhatsAppLink(DEFAULT_MESSAGE)} size="md">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Escríbenos
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded-md p-2 text-text-dark md:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="overflow-hidden border-t border-gray-border bg-white md:hidden"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-md px-3 py-2.5 font-medium text-text-body hover:bg-gray-light hover:text-red-primary"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <Button
                  href={getWhatsAppLink(DEFAULT_MESSAGE)}
                  size="md"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Escríbenos por WhatsApp
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
