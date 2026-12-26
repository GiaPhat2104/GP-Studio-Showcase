import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '../../data/brand';
import { I18N } from '../../data/i18n';
import type { Language } from '../../types/studio';

export interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const LANGS: Language[] = ['vi', 'en', 'ja'];

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const t = I18N[lang].nav;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#showcase', label: t.showcase },
    { href: '#features', label: t.features },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/[0.1] bg-[#080D22]/75 px-4 py-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <img
            src={BRAND.assets.logoMark}
            alt={BRAND.name}
            className="h-8 w-8 rounded-full border border-[#00f0ff]/35 bg-[#030712] p-1 object-contain"
          />
          <div className="leading-none">
            <div className="text-sm font-bold tracking-wide text-white">{BRAND.name}</div>
            <div className="mt-0.5 text-[10px] font-medium tracking-wider text-[#00f0ff]/85">
              STUDIO SHOWCASE
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          {/* VI / EN / JA switcher */}
          <div className="inline-flex items-center rounded-full border border-white/[0.08] bg-black/45 p-0.5">
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase transition cursor-pointer ${
                  lang === code
                    ? 'bg-[#00f0ff]/20 text-[#00f0ff]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Conic glowing CTA button */}
          <a
            href="#contact"
            className="relative hidden sm:inline-flex items-center justify-center overflow-hidden rounded-full p-[1.5px] transition hover:scale-[1.03]"
          >
            <span
              className="absolute inset-[-100%] animate-spin"
              style={{
                animationDuration: '4s',
                background: 'conic-gradient(from 0deg, #00f0ff, #a855f7, #d9a466, #00f0ff)',
              }}
            />
            <span className="relative rounded-full bg-[#080D22] px-4 py-1.5 text-xs font-semibold text-white">
              {t.cta}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-slate-200 md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.1] bg-[#080D22]/95 p-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
