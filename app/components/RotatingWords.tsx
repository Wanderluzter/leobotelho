'use client';

import { useEffect, useState } from 'react';

type Props = {
  words: string[];
  /** Milliseconds each word stays on screen. */
  interval?: number;
};

/** Types each word, waits, deletes it and moves to the next, like a terminal. */
export default function RotatingWords({ words, interval = 1800 }: Props) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(words[0] ?? '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length] ?? '';
    let timeout: number;
    if (!deleting && shown === word) {
      timeout = window.setTimeout(() => setDeleting(true), interval);
    } else if (deleting && shown === '') {
      timeout = window.setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 200);
    } else {
      timeout = window.setTimeout(
        () => setShown(deleting ? word.slice(0, shown.length - 1) : word.slice(0, shown.length + 1)),
        deleting ? 35 : 70,
      );
    }
    return () => window.clearTimeout(timeout);
  }, [shown, deleting, index, words, interval]);

  return (
    <span>
      <span className="text-white">{shown}</span>
      <span className="ml-0.5 inline-block w-[0.6ch] animate-blink bg-blue-500" aria-hidden="true">
        &nbsp;
      </span>
    </span>
  );
}
