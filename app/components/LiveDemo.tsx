'use client';

import { useEffect, useRef, useState } from 'react';
import type { ProjectDemo } from '../projects/data';
import { useLang } from '../i18n/LanguageProvider';

/**
 * Runs another app inside the page, in a frame that looks like a browser window.
 * The app only loads when the visitor presses "Run the app", so the page stays fast.
 */
export default function LiveDemo({ demo, title }: { demo: ProjectDemo; title: string }) {
  const { t } = useLang();
  const [started, setStarted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  let host = demo.url;
  try {
    host = new URL(demo.url).host;
  } catch {
    // keep the raw address
  }

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      frameRef.current?.requestFullscreen?.();
    }
  };

  const openLink = (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10 active:scale-95"
    >
      {t.detail.openNewTab}
      <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  );

  if (!demo.embed) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
        <p className="text-gray-400">{t.detail.demoExternal}</p>
        {openLink}
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-sm text-gray-500">{t.detail.demoHint}</p>
      <div ref={frameRef} className="overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
        {/* Browser-style top bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          </div>
          <span className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-gray-500">
            {host}
          </span>
          {started && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className="font-mono text-[11px] uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
            >
              {fullscreen ? t.detail.exitFullscreen : t.detail.fullscreen}
            </button>
          )}
        </div>

        <div className={`relative ${fullscreen ? 'h-[calc(100vh-45px)]' : 'aspect-[16/10]'}`}>
          {started ? (
            <>
              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-widest text-gray-500">
                  <span className="mr-2 inline-block h-3 w-3 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                  {t.detail.demoLoading}
                </div>
              )}
              <iframe
                src={demo.url}
                title={title}
                onLoad={() => setLoaded(true)}
                className={`absolute inset-0 h-full w-full bg-white transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
                allow="clipboard-write; fullscreen"
                referrerPolicy="no-referrer"
              />
            </>
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="group absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden"
            >
              <span className="bg-grid absolute inset-0" aria-hidden="true" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-[0_0_60px_rgba(59,130,246,0.5)] transition-transform duration-300 group-hover:scale-110">
                ▶
              </span>
              <span className="relative font-mono text-xs uppercase tracking-[0.3em] text-gray-300">{t.detail.demoStart}</span>
            </button>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-xs text-gray-600">{t.detail.demoBlocked}</p>
        {openLink}
      </div>
    </div>
  );
}
