import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { finalCta } from '../../data/content';
import { CONTACT, DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

export function FinalCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-red-primary px-4 py-20 text-white md:py-28">
      <motion.div
        className="mx-auto flex max-w-3xl flex-col items-center text-center"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
          {finalCta.title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
          {finalCta.subtitle}
        </p>

        <a
          href={getWhatsAppLink(DEFAULT_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-red-primary shadow-elevation-3 transition-transform duration-200 motion-safe:animate-pulse-soft motion-safe:hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {finalCta.button}
        </a>

        {/* Alternative: phone call */}
        <div className="mt-8 flex flex-col items-center gap-1 text-white/90">
          <span className="text-sm">{finalCta.callLabel}</span>
          <a
            href={CONTACT.phonePrimaryHref}
            className="inline-flex items-center gap-2 text-lg font-semibold text-white hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CONTACT.phonePrimary}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
