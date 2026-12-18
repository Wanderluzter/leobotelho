'use client';

import { useLang } from './LanguageProvider';
import type { Lang } from './dict';

const options: Lang[] = ['en', 'pt'];

/** EN | PT switch with a sliding highlight. */
export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      className={`relative flex rounded-full border border-white/15 p-0.5 font-mono text-[11px] uppercase tracking-widest ${className}`}
      role="group"
      aria-label={t.nav.language}
    >
      <span
        className={`absolute inset-y-0.5 w-[calc(50%-2px)] rounded-full bg-white transition-transform duration-300 ease-out ${
          lang === 'pt' ? 'translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      />
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`relative z-10 w-10 rounded-full py-1 transition-colors duration-300 ${
            lang === option ? 'text-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
