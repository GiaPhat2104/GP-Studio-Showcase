import type { AccentKey } from '../types/studio';

export const BRAND = {
  name: 'GP DIGITAL',
  studioName: 'GP Studio Showcase System',
  founder: 'Nguyễn Phan Gia Phát',
  phoneDisplay: '0915 478 788',
  phoneHref: 'tel:0915478788',
  zaloUrl: 'https://zalo.me/0915478788',
  email: 'phatgia210406@gmail.com',
  emailHref: 'mailto:phatgia210406@gmail.com',
  facebookUrl: 'https://www.facebook.com/share/1Fe2fcXYem/?mibextid=wwXIfr',
  linkedinUrl: 'https://www.linkedin.com/in/gia-ph%C3%A1t-212229449/',
  year: 2026,
  assets: {
    logoFull: '/images/logo-full.png',
    logoMark: '/images/logo-mark.png',
    logoIcon: '/images/logo-icon.png',
    aiAvatar: '/images/ai-avatar.png',
    aiBanner: '/images/ai-banner.png',
  },
} as const;

export const ACCENT_HEX: Record<
  AccentKey,
  {
    name: string;
    primary: string;
    secondary: string;
    glow: string;
    softBg: string;
    border: string;
    text: string;
  }
> = {
  cyan: {
    name: 'Cyan',
    primary: '#00f0ff',
    secondary: '#38bdf8',
    glow: 'rgba(0, 240, 255, 0.35)',
    softBg: 'rgba(0, 240, 255, 0.12)',
    border: 'rgba(0, 240, 255, 0.42)',
    text: '#67e8f9',
  },
  gold: {
    name: 'Gold',
    primary: '#d9a466',
    secondary: '#f59e0b',
    glow: 'rgba(217, 164, 102, 0.35)',
    softBg: 'rgba(217, 164, 102, 0.12)',
    border: 'rgba(217, 164, 102, 0.45)',
    text: '#fcd34d',
  },
  purple: {
    name: 'Violet',
    primary: '#a855f7',
    secondary: '#818cf8',
    glow: 'rgba(168, 85, 247, 0.35)',
    softBg: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.45)',
    text: '#d8b4fe',
  },
  emerald: {
    name: 'Emerald',
    primary: '#10b981',
    secondary: '#34d399',
    glow: 'rgba(16, 185, 129, 0.35)',
    softBg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.45)',
    text: '#6ee7b7',
  },
};
