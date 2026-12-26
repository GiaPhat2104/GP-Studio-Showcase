import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Eye,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ACCENT_HEX, BRAND } from '../../data/brand';
import { I18N } from '../../data/i18n';
import { TEMPLATES } from '../../data/templates';
import type { AccentKey, Language, TemplateCategory, TemplateItem, TemplateStyle } from '../../types/studio';

export interface ShowcaseGridProps {
  lang: Language;
  onSelectTemplateForContact?: (templateName: string) => void;
}

const CATEGORIES: TemplateCategory[] = ['all', 'portfolio', 'saas', 'agency', 'editorial'];
const ACCENT_KEYS: AccentKey[] = ['cyan', 'gold', 'purple', 'emerald'];

function TemplateMockup({
  style,
  accent,
  mobile = false,
}: {
  style: TemplateStyle;
  accent: AccentKey;
  mobile?: boolean;
}) {
  const hex = ACCENT_HEX[accent];

  if (style === 'bento-studio') {
    return (
      <div className={`grid h-full w-full gap-2 bg-[#070a14] p-3 ${mobile ? 'grid-cols-2' : 'grid-cols-4'}`}>
        <div
          className={`rounded-xl border border-white/10 p-3 flex flex-col justify-between ${mobile ? 'col-span-2 h-24' : 'col-span-2 row-span-2'}`}
          style={{ background: `linear-gradient(135deg, ${hex.softBg}, rgba(8,13,34,0.9))` }}
        >
          <span className="h-2 w-12 rounded-full" style={{ background: hex.primary }} />
          <div>
            <div className="h-3 w-3/4 rounded bg-white/85" />
            <div className="mt-1.5 h-2 w-1/2 rounded bg-white/30" />
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 flex flex-col justify-end">
          <div className="font-mono text-sm font-bold" style={{ color: hex.primary }}>60</div>
          <div className="h-1.5 w-8 rounded bg-white/25 mt-1" />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 flex flex-col justify-end">
          <div className="font-mono text-sm font-bold text-white">99</div>
          <div className="h-1.5 w-8 rounded bg-white/25 mt-1" />
        </div>
        <div
          className={`rounded-xl border border-white/10 bg-white/[0.03] p-2.5 flex items-center gap-2 ${mobile ? 'col-span-2' : 'col-span-2'}`}
        >
          <div className="h-7 w-7 rounded-lg shrink-0" style={{ background: hex.softBg, border: `1px solid ${hex.border}` }} />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-2/3 rounded bg-white/70" />
            <div className="h-1.5 w-1/2 rounded bg-white/25" />
          </div>
        </div>
      </div>
    );
  }

  if (style === 'glassmorphism-pro') {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#040a18] p-3.5">
        <div
          className="absolute -left-6 -top-6 h-24 w-24 rounded-full blur-2xl opacity-55"
          style={{ background: hex.primary }}
        />
        <div
          className="absolute -bottom-8 -right-6 h-28 w-28 rounded-full blur-2xl opacity-40"
          style={{ background: hex.secondary }}
        />
        <div className="relative flex h-full flex-col justify-between gap-2">
          <div className="flex items-center justify-between rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5 backdrop-blur-md">
            <span className="h-2 w-10 rounded-full bg-white/80" />
            <span className="h-2 w-6 rounded-full" style={{ background: hex.primary }} />
          </div>
          <div className="flex-1 rounded-2xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-lg flex flex-col justify-center">
            <div className="h-2.5 w-2/3 rounded bg-white/90" />
            <div className="mt-2 h-2 w-5/6 rounded bg-white/35" />
            <div className="mt-3 flex gap-2">
              <span className="h-5 w-16 rounded-full" style={{ background: hex.primary }} />
              <span className="h-5 w-12 rounded-full border border-white/20 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'swiss-editorial') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0c0d11] p-4 font-sans">
        <div className="flex items-center justify-between border-b border-white/15 pb-2">
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/70">VOL. 04</span>
          <span className="font-mono text-[9px] font-bold" style={{ color: hex.primary }}>100 / 100</span>
        </div>
        <div className="my-2">
          <div className={`font-bold tracking-tight text-white leading-none ${mobile ? 'text-xl' : 'text-2xl'}`}>
            FORM<br />
            <span style={{ color: hex.primary }}>FOLLOWS</span>
          </div>
          <div className="mt-2 h-px w-full bg-white/15" />
          <div className="mt-2 flex items-center justify-between text-[9px] text-white/50 font-mono">
            <span>GRID SYSTEM</span>
            <span>SPACE GROTESK</span>
          </div>
        </div>
      </div>
    );
  }

  if (style === 'aurora-saas') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#030712] p-3.5">
        <div
          className="absolute inset-x-0 top-0 h-20 opacity-30 blur-xl"
          style={{ background: `linear-gradient(90deg, ${hex.primary}, ${hex.secondary}, transparent)` }}
        />
        <div className="relative flex items-center justify-between">
          <span className="h-2 w-12 rounded-full bg-white/80" />
          <span className="rounded-full px-2 py-0.5 text-[9px] font-mono font-bold text-[#030712]" style={{ background: hex.primary }}>
            PRO
          </span>
        </div>
        <div className="relative mt-2 grid grid-cols-3 gap-1.5 flex-1 items-end">
          {[42, 68, 55, 86, 72, 95].slice(0, mobile ? 3 : 6).map((h, i) => (
            <div key={i} className="flex flex-col justify-end h-full">
              <div
                className="w-full rounded-t-md"
                style={{
                  height: `${h}%`,
                  background: i % 2 === 0 ? hex.primary : hex.secondary,
                  opacity: 0.78,
                }}
              />
            </div>
          ))}
        </div>
        <div className="relative mt-2 flex items-center justify-between border-t border-white/10 pt-2">
          <span className="h-1.5 w-14 rounded bg-white/40" />
          <span className="font-mono text-[10px] font-bold" style={{ color: hex.primary }}>+142% CVR</span>
        </div>
      </div>
    );
  }

  if (style === 'warm-luxury') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#09080c] p-4 text-center relative overflow-hidden">
        <div
          className="absolute inset-3 rounded-xl border opacity-45"
          style={{ borderColor: hex.primary }}
        />
        <div className="relative space-y-2">
          <div className="font-mono text-[9px] tracking-[0.28em]" style={{ color: hex.primary }}>
            ATELIER · EST. 2026
          </div>
          <div className="text-lg font-bold tracking-widest text-white">SIGNATURE</div>
          <div className="mx-auto h-px w-12" style={{ background: hex.primary }} />
          <div className="text-[10px] text-white/55">Refined Digital Craft</div>
        </div>
      </div>
    );
  }

  // default: obsidian-cyber
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#030712] p-3.5">
      <div
        className="absolute right-0 top-0 h-24 w-24 rounded-full opacity-25 blur-2xl"
        style={{ background: hex.primary }}
      />
      <div className="relative flex items-center justify-between">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono text-[9px]" style={{ color: hex.primary }}>60 FPS</span>
      </div>
      <div className="relative my-2 space-y-1.5">
        <div className="h-3 w-4/5 rounded bg-white/90" />
        <div className="h-2.5 w-3/5 rounded" style={{ background: hex.primary, opacity: 0.85 }} />
        <div className="h-1.5 w-2/3 rounded bg-white/30 mt-2" />
      </div>
      <div className="relative flex items-center gap-2">
        <span className="h-5 w-16 rounded-full" style={{ background: hex.primary }} />
        <span className="h-5 w-14 rounded-full border border-white/20 bg-white/5" />
      </div>
    </div>
  );
}

export function ShowcaseGrid({ lang, onSelectTemplateForContact }: ShowcaseGridProps) {
  const t = I18N[lang].showcase;
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>('all');
  const [previewItem, setPreviewItem] = useState<TemplateItem | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [previewAccent, setPreviewAccent] = useState<AccentKey>('cyan');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return TEMPLATES;
    return TEMPLATES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const openPreview = (item: TemplateItem) => {
    setPreviewItem(item);
    setPreviewDevice('desktop');
    setPreviewAccent(item.defaultAccent);
  };

  return (
    <section id="showcase" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d9a466]/35 bg-[#d9a466]/10 px-3.5 py-1 text-xs font-semibold text-[#d9a466]">
          <Sparkles className="h-3.5 w-3.5" />
          {t.eyebrow}
        </div>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      {/* Category filter chips */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'border border-[#00f0ff]/50 bg-[#00f0ff]/15 text-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.16)]'
                  : 'border border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/[0.2] hover:text-white'
              }`}
            >
              {t.categories[cat]}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const hex = ACCENT_HEX[item.defaultAccent];
          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080D22]/85 backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/[0.2]"
            >
              {/* Mockup preview */}
              <div className="relative h-48 overflow-hidden border-b border-white/[0.08]">
                <TemplateMockup style={item.style} accent={item.defaultAccent} />
                {item.badge && (
                  <span
                    className="absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md"
                    style={{
                      background: hex.softBg,
                      borderColor: hex.border,
                      color: hex.text,
                    }}
                  >
                    {item.badge[lang]}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => openPreview(item)}
                  className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition duration-200 group-hover:opacity-100 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#030712] shadow-xl">
                    <Eye className="h-3.5 w-3.5" />
                    {t.previewBtn}
                  </span>
                </button>
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">{item.name}</h3>
                    <div className="mt-1 flex items-center gap-1.5">
                      {item.palette.map((color) => (
                        <span
                          key={color}
                          style={{ background: color }}
                          className="h-2.5 w-2.5 rounded-full border border-white/20"
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 text-emerald-300">
                      {item.fps} {t.fpsLabel}
                    </span>
                    <span className="rounded-md border border-[#00f0ff]/25 bg-[#00f0ff]/10 px-1.5 py-0.5 text-[#00f0ff]">
                      {item.lighthouse} {t.scoreLabel}
                    </span>
                  </div>
                </div>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">
                  {item.tagline[lang]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={() => openPreview(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#00f0ff]/45 hover:bg-[#00f0ff]/10 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#00f0ff]" />
                    {t.previewBtn}
                  </button>
                  <a
                    href="#contact"
                    onClick={() => onSelectTemplateForContact?.(item.name)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#030712] transition hover:brightness-110"
                    style={{ background: `linear-gradient(135deg, ${hex.primary}, ${hex.secondary})` }}
                  >
                    <Zap className="h-3.5 w-3.5" />
                    {t.consultBtn}
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Interactive Live Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/[0.12] bg-[#080D22] shadow-2xl"
            >
              {/* Modal top bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-6 py-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{previewItem.name}</h3>
                  <p className="text-xs text-slate-400">{previewItem.tagline[lang]}</p>
                </div>
                <div className="flex items-center gap-2">
                  {/* Device toggle */}
                  <div className="inline-flex rounded-xl border border-white/[0.1] bg-black/40 p-1">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('desktop')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        previewDevice === 'desktop' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      {t.modal.desktop}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('mobile')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        previewDevice === 'mobile' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      {t.modal.mobile}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="rounded-xl border border-white/[0.1] bg-white/[0.05] p-2 text-slate-300 hover:text-white cursor-pointer"
                    aria-label={t.modal.close}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Interactive Canvas frame */}
                <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#030712] p-5">
                  <div
                    className={`overflow-hidden rounded-2xl border border-white/[0.15] shadow-2xl transition-all duration-300 ${
                      previewDevice === 'mobile' ? 'h-80 w-[260px]' : 'h-72 w-full max-w-2xl'
                    }`}
                  >
                    <TemplateMockup
                      style={previewItem.style}
                      accent={previewAccent}
                      mobile={previewDevice === 'mobile'}
                    />
                  </div>

                  {/* Live accent switcher */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <Palette className="h-3.5 w-3.5" />
                      {t.modal.accentLabel}:
                    </span>
                    {ACCENT_KEYS.map((key) => {
                      const c = ACCENT_HEX[key];
                      const active = previewAccent === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPreviewAccent(key)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                            active
                              ? 'border-white/50 bg-white/15 text-white'
                              : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.primary }} />
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description & Features */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {previewItem.description[lang]}
                    </p>
                    <div className="mt-4">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {t.modal.stackLabel}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {previewItem.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.modal.featuresLabel}
                    </div>
                    <ul className="mt-3 space-y-2">
                      {previewItem.features[lang].map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-200">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00f0ff]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.08] cursor-pointer"
                >
                  {t.modal.close}
                </button>
                <a
                  href={`${BRAND.zaloUrl}?text=${encodeURIComponent(
                    `Chào Gia Phát, mình quan tâm mẫu giao diện "${previewItem.name}" (tone ${ACCENT_HEX[previewAccent].name}).`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-bold text-[#030712] transition hover:brightness-110"
                  style={{
                    background: `linear-gradient(135deg, ${ACCENT_HEX[previewAccent].primary}, ${ACCENT_HEX[previewAccent].secondary})`,
                  }}
                >
                  <Zap className="h-3.5 w-3.5" />
                  {t.modal.ctaZalo}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ShowcaseGrid;
