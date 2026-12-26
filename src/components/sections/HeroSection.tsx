import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Zap } from 'lucide-react';
import { BRAND } from '../../data/brand';
import { I18N } from '../../data/i18n';
import type { Language } from '../../types/studio';

export interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = I18N[lang].hero;

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left copy */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 px-4 py-1.5 text-xs font-semibold text-[#00f0ff]"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{t.badge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-6 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t.titleLine1}{' '}
            <span className="bg-gradient-to-r from-[#00f0ff] via-[#a855f7] to-[#d9a466] bg-clip-text text-transparent">
              {t.titleAccent}
            </span>
            <br />
            {t.titleLine2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0"
          >
            {t.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00f0ff] to-sky-400 px-6 py-3 text-sm font-bold text-[#030712] shadow-[0_0_32px_rgba(0,240,255,0.3)] transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              {t.primaryCta}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#d9a466]/50 hover:bg-[#d9a466]/10"
            >
              {t.secondaryCta}
              <ArrowDownRight className="h-4 w-4 text-[#d9a466]" />
            </a>
          </motion.div>

          {/* Metrics strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-4"
          >
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-2xl font-bold text-white">{stat.value}</div>
                <div className="mt-0.5 text-[11px] text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right floating GP DIGITAL medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.14, duration: 0.5 }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            {/* Outer conic spinning halo */}
            <div
              className="absolute inset-0 rounded-full opacity-60 blur-[1px] animate-spin"
              style={{
                animationDuration: '14s',
                background:
                  'conic-gradient(from 0deg, rgba(0,240,255,0.65), transparent 35%, rgba(168,85,247,0.55) 60%, transparent 80%, rgba(217,164,102,0.7))',
                maskImage: 'radial-gradient(closest-side, transparent 88%, black 90%)',
                WebkitMaskImage: 'radial-gradient(closest-side, transparent 88%, black 90%)',
              }}
            />

            {/* Orbit dashed ring */}
            <div className="absolute inset-5 rounded-full border border-dashed border-white/[0.14]" />

            {/* Floating medallion card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-52 w-52 flex-col items-center justify-center rounded-3xl border border-white/[0.14] bg-gradient-to-br from-[#0c1430]/95 to-[#050814]/95 p-6 text-center shadow-[0_24px_80px_rgba(0,240,255,0.18)] backdrop-blur-xl sm:h-56 sm:w-56"
            >
              <img
                src={BRAND.assets.logoIcon}
                alt={BRAND.name}
                className="h-16 w-16 rounded-2xl border border-[#00f0ff]/30 bg-[#030712] p-2 object-contain shadow-[0_0_24px_rgba(0,240,255,0.22)]"
              />
              <div className="mt-4 text-lg font-bold tracking-wider text-white">{BRAND.name}</div>
              <div className="mt-1 text-[11px] font-medium text-[#d9a466]">{t.medallionRole}</div>
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                60 FPS READY
              </div>
            </motion.div>

            {/* Floating chips */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-2 top-10 rounded-full border border-[#00f0ff]/35 bg-[#080D22]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#00f0ff] shadow-lg backdrop-blur-md"
            >
              React 19 + Motion
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute -right-2 bottom-12 rounded-full border border-[#d9a466]/40 bg-[#080D22]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#d9a466] shadow-lg backdrop-blur-md"
            >
              VI · EN · JA
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
