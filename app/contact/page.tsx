'use client';

import { useState } from 'react';
import Reveal from '../components/Reveal';
import { useLang } from '../i18n/LanguageProvider';

const EMAIL = 'leobotelho27@outlook.com';

const icons = {
  email: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
  ),
  location: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
  ),
  link: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 14a4 4 0 005.66 0l3-3a4 4 0 00-5.66-5.66l-1 1M14 10a4 4 0 00-5.66 0l-3 3a4 4 0 005.66 5.66l1-1" />
  ),
};

export default function Contact() {
  const { t } = useLang();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Opens the visitor's own email app with the message filled in.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${formData.message}\n\n— ${formData.name} (${formData.email})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const contactInfo = [
    {
      title: t.contact.email,
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      icon: icons.email,
    },
    {
      title: t.contact.location,
      value: t.contact.locationValue,
      href: undefined,
      icon: icons.location,
    },
    {
      title: 'LinkedIn',
      value: 'linkedin.com/in/leojosé',
      href: 'https://www.linkedin.com/in/leojos%C3%A9/',
      icon: icons.link,
    },
  ];

  const socials = [
    { label: 'GitHub', href: 'https://github.com/Wanderluzter' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leojos%C3%A9/' },
    { label: 'itch.io', href: 'https://wanderluzter.itch.io' },
  ];

  const fields = [
    { name: 'name', label: t.contact.name, type: 'text', placeholder: t.contact.namePh },
    { name: 'email', label: t.contact.email, type: 'email', placeholder: t.contact.emailPh },
    { name: 'subject', label: t.contact.subject, type: 'text', placeholder: t.contact.subjectPh },
  ] as const;

  const inputClass =
    'peer w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-gray-600 transition-all duration-300 focus:border-blue-500 focus:bg-blue-500/5 focus:outline-none focus:ring-4 focus:ring-blue-500/10';

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <p className="mb-4 animate-fade-up font-mono text-xs uppercase tracking-[0.3em] text-blue-500">{t.contact.eyebrow}</p>
          <h1 className="mb-4 animate-fade-up text-5xl font-bold tracking-tight text-white [animation-delay:80ms] md:text-6xl">
            {t.contact.title}
          </h1>
          <p className="max-w-2xl animate-fade-up text-lg text-gray-400 [animation-delay:160ms]">
            {t.contact.intro}
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur sm:p-8"
            >
              {fields.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="mb-2 block font-mono text-xs uppercase tracking-widest text-gray-400">
                    {field.label}
                  </label>
                  <input
                    id={field.name}
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={inputClass}
                    required
                  />
                </div>
              ))}

              <div>
                <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-gray-400">
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.contact.messagePh}
                  rows={6}
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>

              <button
                type="submit"
                className="group relative w-full overflow-hidden rounded-lg bg-blue-600 py-3 font-semibold text-white transition-all hover:bg-blue-500 active:scale-[0.98]"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative flex items-center justify-center gap-2">
                  {t.contact.send}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </button>

              <p className="min-h-5 text-center text-sm text-gray-500" aria-live="polite">
                {status === 'opened' && t.contact.opened}
              </p>
            </form>
          </Reveal>

          {/* Contact Information */}
          <div className="space-y-4">
            {contactInfo.map((info, idx) => {
              const content = (
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:border-blue-500/50 group-hover:bg-blue-500/10">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                      {info.icon}
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <h3 className="mb-1 font-mono text-xs uppercase tracking-widest text-gray-500">{info.title}</h3>
                    <p className="break-words text-white transition-colors group-hover:text-blue-400">{info.value}</p>
                  </div>
                </div>
              );
              return (
                <Reveal key={info.title} delay={idx * 100}>
                  {info.href ? (
                    <a
                      href={info.href}
                      {...(info.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group block rounded-xl border border-white/5 p-4 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.03]"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group rounded-xl border border-white/5 p-4">{content}</div>
                  )}
                </Reveal>
              );
            })}

            <Reveal delay={300}>
              <button
                type="button"
                onClick={copyEmail}
                className="w-full rounded-xl border border-dashed border-white/15 p-4 font-mono text-xs uppercase tracking-widest text-gray-400 transition-all hover:border-blue-500/50 hover:text-white active:scale-[0.98]"
                aria-live="polite"
              >
                {copied ? t.contact.copied : t.contact.copy}
              </button>
            </Reveal>

            {/* Additional Info */}
            <Reveal delay={400} className="mt-8 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-gray-500">{t.contact.connect}</h3>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/50 hover:text-white"
                  >
                    {social.label}
                    <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
