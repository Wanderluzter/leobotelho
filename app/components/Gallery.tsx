'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import type { ProjectImage } from '../projects/data';
import { useLang } from '../i18n/LanguageProvider';

/** Grid of screenshots that open in a full-screen viewer with keyboard navigation. */
export default function Gallery({ images }: { images: ProjectImage[] }) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : images[open];

  return (
    <>
      <p className="mb-4 text-sm text-gray-500">{t.detail.galleryHint}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpen(i)}
            className={`group relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:border-blue-500/50 ${
              i === 0 && images.length > 2 ? 'col-span-2 row-span-2 aspect-auto sm:aspect-auto' : ''
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt[lang]}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          className="fixed inset-0 z-[80] flex animate-fade-in items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt[lang]}
          onClick={close}
        >
          <div className="relative h-[80vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt[lang]} fill sizes="100vw" className="object-contain" priority />
          </div>

          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center font-mono text-xs text-gray-400">
            {current.alt[lang]} · {open + 1}/{images.length}
          </p>

          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black"
          >
            {t.detail.close} ✕
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label={t.detail.prevImage}
                className="absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-white/20 text-xl text-white transition-colors hover:bg-white hover:text-black"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label={t.detail.nextImage}
                className="absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-white/20 text-xl text-white transition-colors hover:bg-white hover:text-black"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
