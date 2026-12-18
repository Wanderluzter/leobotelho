'use client';

import { useEffect, useRef } from 'react';

/** Thin blue bar at the very top that fills as the page scrolls. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-px origin-left scale-x-0 bg-linear-to-r from-blue-500 via-blue-400 to-white"
      aria-hidden="true"
    />
  );
}
