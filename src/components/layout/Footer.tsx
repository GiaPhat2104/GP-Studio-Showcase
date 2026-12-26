import { ArrowUp, Clock, ExternalLink, Mail, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND } from '../../data/brand';
import { I18N } from '../../data/i18n';
import type { Language } from '../../types/studio';

export interface FooterProps {
  lang: Language;
}

function formatHcmTime(): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Footer({ lang }: FooterProps) {
  const t = I18N[lang].footer;
  const [time, setTime] = useState(formatHcmTime);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatHcmTime()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#040814]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <img
              src={BRAND.assets.logoFull}
              alt={BRAND.name}
              className="h-9 w-auto object-contain"
            />
            <p className="text-xs leading-relaxed text-slate-400">{t.tagline}</p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-black/40 px-3 py-1 font-mono text-[11px] text-[#00f0ff]">
              <Clock className="h-3.5 w-3.5" />
              <span>{t.localTime}: {time}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 text-xs">
            <div className="space-y-2.5">
              <div className="font-semibold uppercase tracking-wider text-slate-300">
                {BRAND.founder}
              </div>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2 text-slate-400 transition hover:text-[#00f0ff]"
              >
                <Phone className="h-3.5 w-3.5" />
                {BRAND.phoneDisplay}
              </a>
              <a
                href={BRAND.emailHref}
                className="flex items-center gap-2 text-slate-400 transition hover:text-[#00f0ff]"
              >
                <Mail className="h-3.5 w-3.5" />
                {BRAND.email}
              </a>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold uppercase tracking-wider text-slate-300">Connect</div>
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-[#00f0ff]"
              >
                Zalo <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-[#00f0ff]"
              >
                Facebook <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-400 transition hover:text-[#00f0ff]"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500">
          <span>
            © {BRAND.year} {BRAND.name} · {BRAND.founder}. {t.rights}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-[#00f0ff]/40 hover:text-[#00f0ff] cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            {t.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
