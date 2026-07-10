import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { valueProps, valuePropsHeading } from '../../data/content';

// Staggered fade-up entrance (100ms between cards, per design guide).
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export function ValueProps() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title={valuePropsHeading.title}
          subtitle={valuePropsHeading.subtitle}
        />

        <motion.ul
          className="mt-12 grid gap-6 md:grid-cols-3"
          variants={container}
          initial={reducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {valueProps.map(({ icon: Icon, title, description }) => (
            <motion.li key={title} variants={reducedMotion ? undefined : item}>
              <Card hover className="flex h-full flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-primary/10 text-red-primary">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed">{description}</p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
