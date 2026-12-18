'use client';

import { useEffect, useState } from 'react';

const GLYPHS = '01<>/\\{}[]#*+=_';

type Props = {
  text: string;
  className?: string;
  /** Milliseconds between frames. */
  speed?: number;
};

/** Shows the text as random binary-ish glyphs that settle into the real letters. */
export default function ScrambleText({ text, className = '', speed = 35 }: Props) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const total = text.length * 3;
    const id = window.setInterval(() => {
      frame += 1;
      const settled = Math.floor(frame / 3);
      setOutput(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ' || i < settled) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(''),
      );
      if (frame >= total) {
        window.clearInterval(id);
        setOutput(text);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{output}</span>
    </span>
  );
}
