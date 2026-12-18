'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLang } from '../i18n/LanguageProvider';
import LanguageToggle from '../i18n/LanguageToggle';

const links = [
  { href: '/', key: 'home' },
  { href: '/about', key: 'about' },
  { href: '/projects', key: 'projects' },
  { href: '/contact', key: 'contact' },
] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled || isOpen
          ? 'border-white/10 bg-black/70 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 font-mono text-lg font-bold tracking-[0.2em] text-white"
          >
            <span className="text-blue-500 transition-transform duration-300 group-hover:translate-x-0.5">&gt;</span>
            LEO BOTELHO
            <span className="inline-block h-4 w-2 animate-blink bg-blue-500" aria-hidden="true" />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                    active ? 'text-white' : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {t.nav[link.key]}
                  <span
                    className={`absolute inset-x-4 -bottom-px h-px origin-left bg-blue-500 transition-transform duration-300 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
            <LanguageToggle className="ml-4" />
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative h-10 w-10 text-gray-400 transition-colors hover:text-white"
            aria-label={t.nav.toggle}
            aria-expanded={isOpen}
          >
            <span
              className={`absolute left-2 right-2 h-0.5 bg-current transition-all duration-300 ${
                isOpen ? 'top-1/2 rotate-45' : 'top-3'
              }`}
            />
            <span
              className={`absolute left-2 right-2 top-1/2 h-0.5 bg-current transition-opacity duration-200 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-2 right-2 h-0.5 bg-current transition-all duration-300 ${
                isOpen ? 'top-1/2 -rotate-45' : 'bottom-3'
              }`}
            />
          </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`grid transition-all duration-300 ease-out md:hidden ${
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-1 pb-6 pt-2">
              {links.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    tabIndex={isOpen ? 0 : -1}
                    style={{ transitionDelay: isOpen ? `${i * 50}ms` : '0ms' }}
                    className={`flex items-center justify-between border-b border-white/5 px-2 py-3 font-mono text-sm uppercase tracking-[0.2em] transition-all duration-300 ${
                      isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                    } ${active ? 'text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    <span>
                      <span className="mr-3 text-blue-500">0{i + 1}</span>
                      {t.nav[link.key]}
                    </span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
