'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { useLang } from '../i18n/LanguageProvider';
import { PERSONA_URL } from '../persona';

/**
 * "Um convite para me conhecer": mostra, numa janela, os últimos textos
 * publicados no Persona. A janela só carrega quando chega perto da tela.
 */
export default function PersonaInvite() {
  const { t, lang } = useLang();
  const boxRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!PERSONA_URL) return null;

  let host = PERSONA_URL;
  try {
    host = new URL(PERSONA_URL).host;
  } catch {
    // keep the raw address
  }

  return (
    <section className="mb-24">
      <Reveal>
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-blue-500">{t.about.persona.eyebrow}</p>
        <h2 className="mb-3 text-3xl font-bold text-white">{t.about.persona.title}</h2>
        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-gray-400">{t.about.persona.text}</p>
      </Reveal>

      <Reveal delay={120}>
        <div ref={boxRef} className="overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            </div>
            <span className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-gray-500">
              {host}
            </span>
            <a
              href={PERSONA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
            >
              {t.about.persona.open} ↗
            </a>
          </div>
          <div className="relative h-[560px]">
            {!loaded && (
              <div className="absolute inset-0 animate-pulse bg-white/[0.02]" aria-hidden="true" />
            )}
            {visible && (
              <iframe
                key={lang}
                src={`${PERSONA_URL}/embed?lang=${lang}`}
                title={t.about.persona.title}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                onLoad={() => setLoaded(true)}
                className="h-full w-full border-0"
              />
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
