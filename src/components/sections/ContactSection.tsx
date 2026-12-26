import { Globe2, Mail, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND } from '../../data/brand';
import { I18N } from '../../data/i18n';
import { TEMPLATES } from '../../data/templates';
import type { Language } from '../../types/studio';
import { InteractiveGlobe } from '../effects/InteractiveGlobe';

export interface ContactSectionProps {
  lang: Language;
  selectedTemplate?: string;
}

export function ContactSection({ lang, selectedTemplate = '' }: ContactSectionProps) {
  const t = I18N[lang].contact;
  const [name, setName] = useState('');
  const [template, setTemplate] = useState(selectedTemplate || TEMPLATES[0].name);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (selectedTemplate) {
      setTemplate(selectedTemplate);
    }
  }, [selectedTemplate]);

  const summaryText = `Chào Gia Phát, mình là ${name.trim() || 'khách hàng mới'}. Mình quan tâm mẫu giao diện "${template}". ${message.trim()}`;
  const zaloLink = `${BRAND.zaloUrl}?text=${encodeURIComponent(summaryText)}`;
  const mailLink = `${BRAND.emailHref}?subject=${encodeURIComponent(
    `[GP Studio] Tư vấn mẫu ${template}`,
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#080D22]/95 via-[#070b1c]/95 to-[#0d1028]/95 p-6 sm:p-10 backdrop-blur-xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Globe & Direct Contact Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-3.5 py-1 text-xs font-semibold text-[#00f0ff]">
                <Globe2 className="h-3.5 w-3.5" />
                {t.eyebrow}
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
                {t.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <InteractiveGlobe />
              <span className="mt-1 font-mono text-[11px] text-slate-500">{t.globeHint}</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-[#00f0ff]/25 bg-[#00f0ff]/10 p-3.5 text-center transition hover:bg-[#00f0ff]/20"
              >
                <MessageCircle className="h-4 w-4 text-[#00f0ff]" />
                <span className="text-xs font-semibold text-white">{t.cards.zalo}</span>
              </a>
              <a
                href={BRAND.phoneHref}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-3.5 text-center transition hover:bg-emerald-400/20"
              >
                <Phone className="h-4 w-4 text-emerald-300" />
                <span className="text-xs font-semibold text-white">{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={BRAND.emailHref}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-[#d9a466]/30 bg-[#d9a466]/10 p-3.5 text-center transition hover:bg-[#d9a466]/20"
              >
                <Mail className="h-4 w-4 text-[#d9a466]" />
                <span className="text-xs font-semibold text-white">{t.cards.email}</span>
              </a>
            </div>
          </div>

          {/* Right: Ready-to-send composer */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-6 sm:p-7 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {t.form.name}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.form.namePlaceholder}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#080D22]/85 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00f0ff]/55"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {t.form.template}
                </label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#080D22]/85 px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#00f0ff]/55"
                >
                  {TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.name} className="bg-[#080D22]">
                      {tpl.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  {t.form.message}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.form.messagePlaceholder}
                  className="w-full rounded-xl border border-white/[0.1] bg-[#080D22]/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00f0ff]/55"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={zaloLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00f0ff] to-sky-400 px-5 py-3 text-sm font-bold text-[#030712] shadow-[0_0_24px_rgba(0,240,255,0.25)] transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.form.sendZalo}
                </a>
                <a
                  href={mailLink}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#d9a466]/35 bg-[#d9a466]/10 px-5 py-3 text-sm font-semibold text-[#d9a466] transition hover:bg-[#d9a466]/20"
                >
                  <Mail className="h-4 w-4" />
                  {t.form.sendEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
