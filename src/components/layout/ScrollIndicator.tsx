import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Subtle "scroll down" mouse hint, fixed bottom-center (desktop only, to avoid
 * the mobile WhatsApp button). Fades out once the page bottom is reached.
 */
export function ScrollIndicator() {
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const reached =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      setAtBottom(reached);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 text-text-dark/40 md:block"
      animate={{ opacity: atBottom ? 0 : 1, y: atBottom ? 12 : 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <svg width="26" height="42" viewBox="0 0 26 42" fill="none">
        <rect
          x="1"
          y="1"
          width="24"
          height="40"
          rx="12"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="13"
          cy="11"
          r="3"
          fill="currentColor"
          className="motion-safe:animate-bounce-soft"
        />
      </svg>
    </motion.div>
  );
}
