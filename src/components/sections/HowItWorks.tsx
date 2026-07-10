import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import {
  steps,
  howItWorksHeading,
  howItWorksCta,
} from '../../data/content';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

// Animated connector that "draws" itself when scrolled into view.
// Horizontal between steps on desktop, vertical between stacked steps on mobile.
function Connector() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : { pathLength: 0 };

  return (
    <>
      {/* Horizontal (desktop) */}
      <svg
        className="hidden h-2 flex-1 md:block"
        viewBox="0 0 100 2"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.line
          x1="4"
          y1="1"
          x2="96"
          y2="1"
          stroke="#D32F2F"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={initial}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </svg>

      {/* Vertical (mobile) */}
      <svg
        className="h-10 w-2 md:hidden"
        viewBox="0 0 2 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.line
          x1="1"
          y1="4"
          x2="1"
          y2="96"
          stroke="#D32F2F"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={initial}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </svg>
    </>
  );
}

export function HowItWorks() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title={howItWorksHeading.title}
          subtitle={howItWorksHeading.subtitle}
        />

        <ol className="mt-14 flex flex-col items-center md:flex-row md:items-start md:justify-between">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <Fragment key={title}>
              <motion.li
                className="flex max-w-xs flex-col items-center text-center md:flex-1"
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: index * 0.1 }}
              >
                {/* Number + icon */}
                <div className="relative motion-safe:animate-pulse-soft">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-primary text-white shadow-elevation-2">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-text-dark text-xs font-bold text-white">
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed">{description}</p>
              </motion.li>

              {index < steps.length - 1 && <Connector />}
            </Fragment>
          ))}
        </ol>

        <div className="mt-14 flex justify-center">
          <Button href={getWhatsAppLink(DEFAULT_MESSAGE)} size="lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {howItWorksCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
