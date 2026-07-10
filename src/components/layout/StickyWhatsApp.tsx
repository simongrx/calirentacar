import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

/**
 * Floating WhatsApp button — bottom-center on mobile, bottom-right on desktop.
 * Positioning lives on a flex wrapper (not transforms) because Framer Motion
 * overrides the inline transform while animating.
 */
export function StickyWhatsApp() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center md:bottom-6 md:justify-end md:pr-6">
      <motion.a
        href={getWhatsAppLink(DEFAULT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="pointer-events-auto flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-white shadow-elevation-4"
        initial={reducedMotion ? false : { y: 96, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 }}
        whileHover={reducedMotion ? undefined : { scale: 1.1 }}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="text-sm">WhatsApp</span>
      </motion.a>
    </div>
  );
}
