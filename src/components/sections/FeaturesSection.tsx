import { motion } from 'framer-motion';
import { Globe, Layers, Rocket, Shield, Sparkles, Zap } from 'lucide-react';
import { ACCENT_HEX } from '../../data/brand';
import { I18N } from '../../data/i18n';
import { FEATURES } from '../../data/templates';
import type { FeatureItem, Language } from '../../types/studio';

export interface FeaturesSectionProps {
  lang: Language;
}

const ICONS: Record<FeatureItem['icon'], typeof Zap> = {
  zap: Zap,
  sparkles: Sparkles,
  globe: Globe,
  layers: Layers,
  shield: Shield,
  rocket: Rocket,
};

export function FeaturesSection({ lang }: FeaturesSectionProps) {
  const t = I18N[lang].features;

  return (
    <section id="features" className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#a855f7]/35 bg-[#a855f7]/10 px-3.5 py-1 text-xs font-semibold text-[#d8b4fe]">
          <Layers className="h-3.5 w-3.5" />
          {t.eyebrow}
        </div>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feat, idx) => {
          const Icon = ICONS[feat.icon];
          const hex = ACCENT_HEX[feat.accent];

          return (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-2xl border border-white/[0.08] bg-[#080D22]/80 p-6 backdrop-blur-xl transition hover:border-white/[0.18]"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    background: hex.softBg,
                    borderColor: hex.border,
                    color: hex.primary,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                  style={{
                    background: hex.softBg,
                    borderColor: hex.border,
                    color: hex.text,
                  }}
                >
                  {feat.metric}
                </span>
              </div>
              <h3 className="mt-5 text-base font-bold text-white">{feat.title[lang]}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {feat.description[lang]}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturesSection;
