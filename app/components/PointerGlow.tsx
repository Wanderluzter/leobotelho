'use client';

import { useEffect, useRef } from 'react';

/** A soft blue light behind the page content that follows the pointer. */
export default function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--x', `${e.clientX}px`);
        ref.current?.style.setProperty('--y', `${e.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="pointer-glow pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />;
}
