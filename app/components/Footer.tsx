'use client';

import Link from 'next/link';
import { useLang } from '../i18n/LanguageProvider';

const connect = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leojos%C3%A9/', external: true },
  { label: 'GitHub', href: 'https://github.com/Wanderluzter', external: true },
  { label: 'Email', href: 'mailto:leobotelho27@outlook.com', external: false },
  { label: 'itch', href: 'https://wanderluzter.itch.io', external: true },
];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <Link href="/" className="font-mono text-sm font-bold tracking-[0.2em] text-white">
            LEO BOTELHO
          </Link>
          <p className="mt-2 font-mono text-xs uppercase tracking-widest text-gray-600">
            © 2026 Leo Botelho · {t.footer.tagline}
          </p>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-gray-500">{t.footer.connect}</h3>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {connect.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="link-underline text-sm text-gray-400 transition-colors hover:text-blue-400"
              >
                {item.label === 'itch' ? t.footer.itch : item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
