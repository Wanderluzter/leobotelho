'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '../i18n/LanguageProvider';

/** One screenshot in the preview carousel. Files live in public/projects/preview/. */
type Slide = {
  src: string;
  /** Slug of the project page the slide links to. */
  slug: string;
  app: string;
  caption: { en: string; pt: string };
};

const slides: Slide[] = [
  {
    src: '/projects/preview/eschool-globo.webp',
    slug: 'eschool',
    app: 'Eschool',
    caption: {
      en: 'History globe: borders, events and routes around the year 1500',
      pt: 'Globo da história: fronteiras, eventos e rotas por volta de 1500',
    },
  },
  {
    src: '/projects/preview/eschool-trilhas.webp',
    slug: 'eschool',
    app: 'Eschool',
    caption: {
      en: 'Knowledge timeline linking the 14 subjects, in dark mode',
      pt: 'Linha do tempo do conhecimento ligando as 14 matérias, no modo escuro',
    },
  },
  {
    src: '/projects/preview/eschool-quimica.webp',
    slug: 'eschool',
    app: 'Eschool',
    caption: {
      en: 'Chemistry bench: phenolphthalein turns pink in a basic solution',
      pt: 'Bancada de química: a fenolftaleína fica rosa em meio básico',
    },
  },
  {
    src: '/projects/preview/hearth-inicio.webp',
    slug: 'hearth',
    app: 'Hearth',
    caption: {
      en: "A sample household's day: tasks, bills, groceries and devices",
      pt: 'O dia de uma casa de exemplo: tarefas, contas, compras e dispositivos',
    },
  },
  {
    src: '/projects/preview/hearth-planta.webp',
    slug: 'hearth',
    app: 'Hearth',
    caption: {
      en: 'Drag-and-drop floor plan with rooms, windows and devices',
      pt: 'Planta da casa com arrastar e soltar: cômodos, janelas e dispositivos',
    },
  },
  {
    src: '/projects/preview/nihongo-pratica.webp',
    slug: 'nihongo',
    app: 'Nihongo',
    caption: {
      en: 'Practice without an account: kana, vocabulary and particles',
      pt: 'Prática sem conta: kana, vocabulário e partículas',
    },
  },
  {
    src: '/projects/preview/nihongo-kana.webp',
    slug: 'nihongo',
    app: 'Nihongo',
    caption: {
      en: 'Stroke order for every hiragana and katakana',
      pt: 'Ordem dos traços de cada hiragana e katakana',
    },
  },
  {
    src: '/projects/preview/neos-capa.webp',
    slug: 'neos',
    app: 'neos',
    caption: {
      en: 'Newspaper-style front page, before the first news update',
      pt: 'Primeira página com cara de jornal, antes da primeira atualização',
    },
  },
];

const AUTOPLAY_MS = 6000;

/** Carousel with screenshots of the apps that run live on this site. */
export default function Showcase() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState(0);
  // Autoplay starts off and is turned on after mount unless the visitor prefers reduced motion.
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false); // temporary pause while hovered or focused
  const touchStart = useRef<number | null>(null);
  const total = slides.length;

  const go = useCallback((i: number) => setIndex(((i % total) + total) % total), [total]);
  const step = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!media.matches);
  }, []);

  useEffect(() => {
    if (!playing || paused) return;
    const id = window.setInterval(() => step(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [playing, paused, step]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(total - 1);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') touchStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const dx = e.clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  };

  const current = slides[index];

  /** Position of slide i relative to the current one, wrapping around: 0 is centred, -1 and 1 are the side previews. */
  const offsetOf = (i: number) => {
    let d = (i - index + total) % total;
    if (d > total / 2) d -= total;
    return d;
  };

  return (
    <section
      aria-roledescription={t.projects.preview.carousel}
      aria-label={t.projects.preview.title}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      className="mb-16 animate-fade-up [animation-delay:240ms]"
    >
      <div className="mb-4 flex items-center gap-4">
        <h2 className="font-mono text-sm uppercase tracking-[0.3em] text-white">{t.projects.preview.title}</h2>
        <span className="h-px flex-1 bg-linear-to-r from-white/20 to-transparent" />
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={!playing}
          className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-gray-400 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          {playing ? `❚❚ ${t.projects.preview.pause}` : `▶ ${t.projects.preview.play}`}
        </button>
      </div>

      {/* Stage: the current screen in the middle, the previous and next ones peeking at the sides */}
      <div
        className="relative overflow-hidden py-2 [--w:84%] md:[--w:72%]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          touchStart.current = null;
        }}
      >
        <div className="relative mx-auto aspect-[16/10] w-[var(--w)] touch-pan-y" aria-live={playing && !paused ? 'off' : 'polite'}>
          {slides.map((slide, i) => {
            const d = offsetOf(i);
            const isCurrent = d === 0;
            const isSide = Math.abs(d) === 1;
            return (
              <div
                key={slide.src}
                role="group"
                aria-roledescription={t.projects.preview.slide}
                aria-label={t.projects.preview.slideOf(i + 1, total)}
                aria-hidden={!isCurrent}
                onClick={isSide ? () => go(i) : undefined}
                className={`absolute inset-0 overflow-hidden rounded-xl border bg-white/5 transition-[transform,opacity,filter,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCurrent
                    ? 'z-10 border-white/15 shadow-[0_30px_80px_-20px_rgba(59,130,246,0.35)]'
                    : 'z-0 border-white/5'
                } ${isSide ? 'cursor-pointer hover:opacity-70' : ''} ${!isCurrent && !isSide ? 'pointer-events-none' : ''}`}
                style={{
                  transform: `translateX(calc(${d} * (100% + 1.25rem))) scale(${isCurrent ? 1 : 0.86})`,
                  opacity: isCurrent ? 1 : isSide ? 0.45 : 0,
                  filter: isCurrent ? 'none' : 'saturate(0.7)',
                }}
              >
                <Image
                  src={slide.src}
                  alt={`${slide.app}: ${slide.caption[lang]}`}
                  fill
                  quality={90}
                  sizes="(min-width: 1152px) 830px, (min-width: 768px) 72vw, 84vw"
                  priority={Math.abs(d) <= 1}
                  draggable={false}
                  className="select-none object-cover object-top"
                />
              </div>
            );
          })}

          {/* Previous / next, on the edges of the current screen */}
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t.projects.preview.prev}
            className="absolute left-0 top-1/2 z-20 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 text-lg text-white backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t.projects.preview.next}
            className="absolute right-0 top-1/2 z-20 h-11 w-11 -translate-y-1/2 translate-x-1/2 rounded-full border border-white/20 bg-black/70 text-lg text-white backdrop-blur transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            →
          </button>
        </div>
      </div>

      {/* Caption of the current screen */}
      <div className="mx-auto mt-5 flex w-[84%] flex-wrap items-center justify-between gap-3 md:w-[72%]">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-400">
            {current.app} · {index + 1}/{total}
          </p>
          <p className="text-sm text-gray-200 sm:text-base">{current.caption[lang]}</p>
        </div>
        <Link
          href={`/projects/${current.slug}`}
          className="group/btn flex shrink-0 items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-blue-500 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.projects.preview.open(current.app)}
          <span className="transition-transform group-hover/btn:translate-x-0.5">→</span>
        </Link>
      </div>

      {/* Dots */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => go(i)}
            aria-label={t.projects.preview.goTo(i + 1, slide.app)}
            aria-current={i === index ? 'true' : undefined}
            className="group p-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-6 bg-blue-500' : 'w-1.5 bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-gray-500">{t.projects.preview.hint}</p>
    </section>
  );
}
