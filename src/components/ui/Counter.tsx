import { useInView } from 'react-intersection-observer';
import { useCounter } from '../../hooks/useCounter';

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

/** Animated number that counts up the first time it scrolls into view. */
export function Counter({
  target,
  prefix = '',
  suffix = '',
  duration,
  className = '',
}: CounterProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const value = useCounter(target, duration, inView);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
