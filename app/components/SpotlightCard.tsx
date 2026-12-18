'use client';

import type { MouseEvent, ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

/** A card with a soft blue light that follows the pointer and a slight lift on hover. */
export default function SpotlightCard({ children, className = '' }: Props) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMove}
      className={`spotlight group rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-[0_20px_60px_-20px_rgba(59,130,246,0.35)] ${className}`}
    >
      {children}
    </div>
  );
}
