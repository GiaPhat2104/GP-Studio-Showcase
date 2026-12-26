export type Language = 'vi' | 'en' | 'ja';

export type TemplateCategory = 'all' | 'portfolio' | 'saas' | 'agency' | 'editorial';

export type AccentKey = 'cyan' | 'gold' | 'purple' | 'emerald';

export type TemplateStyle =
  | 'obsidian-cyber'
  | 'bento-studio'
  | 'glassmorphism-pro'
  | 'swiss-editorial'
  | 'aurora-saas'
  | 'warm-luxury';

export interface LocalizedText {
  vi: string;
  en: string;
  ja: string;
}

export interface TemplateItem {
  id: string;
  style: TemplateStyle;
  name: string;
  category: Exclude<TemplateCategory, 'all'>;
  tagline: LocalizedText;
  description: LocalizedText;
  defaultAccent: AccentKey;
  palette: [string, string, string];
  fps: number;
  lighthouse: number;
  techStack: string[];
  badge?: LocalizedText;
  features: {
    vi: string[];
    en: string[];
    ja: string[];
  };
}

export interface FeatureItem {
  id: string;
  icon: 'zap' | 'sparkles' | 'globe' | 'layers' | 'shield' | 'rocket';
  accent: AccentKey;
  title: LocalizedText;
  description: LocalizedText;
  metric: string;
}
