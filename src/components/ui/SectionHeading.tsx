import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  /** Light text for dark/image backgrounds. */
  light?: boolean;
  className?: string;
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: '0.5em' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const lineVariant: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.15 },
  },
};

const subtitleVariant: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: 0.2 },
  },
};

/** Section header with a word-by-word reveal + accent line on scroll into view. */
export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotion();
  const alignClasses =
    align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <motion.div
      className={`flex flex-col ${alignClasses} ${className}`}
      variants={container}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <h2
        className={`flex flex-wrap gap-x-[0.26em] text-6xl font-bold leading-[1.05] md:text-7xl ${
          align === 'center' ? 'justify-center' : ''
        } ${light ? 'text-white' : ''}`}
      >
        {title.split(' ').map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block"
            variants={reducedMotion ? undefined : wordVariant}
          >
            {word}
          </motion.span>
        ))}
      </h2>

      <motion.span
        aria-hidden="true"
        className={`mt-5 block h-1 w-16 rounded-full ${
          light ? 'bg-white' : 'bg-red-primary'
        }`}
        variants={reducedMotion ? undefined : lineVariant}
      />

      {subtitle && (
        <motion.p
          className={`mt-4 max-w-2xl text-base leading-relaxed md:text-lg ${
            light ? 'text-white/80' : ''
          }`}
          variants={reducedMotion ? undefined : subtitleVariant}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
