import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

/** Base elevated container. `hover` adds a subtle lift + scale on pointer. */
export function Card({ children, hover = false, className = '' }: CardProps) {
  const hoverClasses = hover
    ? 'transition-all duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.02] hover:shadow-elevation-3'
    : '';

  return (
    <div
      className={`rounded-xl bg-white p-6 shadow-elevation-2 md:p-7 ${hoverClasses} ${className}`}
    >
      {children}
    </div>
  );
}
