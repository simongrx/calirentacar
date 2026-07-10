import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  mode?: 'single' | 'multi';
  defaultOpen?: number[];
}

/** Reusable accordion. Used by Requisitos and FAQ. */
export function Accordion({
  items,
  mode = 'single',
  defaultOpen = [],
}: AccordionProps) {
  const [open, setOpen] = useState<Set<number>>(new Set(defaultOpen));
  const reducedMotion = useReducedMotion();

  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        if (mode === 'single') next.clear();
        next.add(i);
      }
      return next;
    });
  };

  return (
    <div className="divide-y divide-gray-border overflow-hidden rounded-xl border border-gray-border bg-white">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.title}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-gray-light"
            >
              <span className="font-heading font-semibold text-text-dark">
                {item.title}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-red-primary transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 leading-relaxed text-text-body">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
