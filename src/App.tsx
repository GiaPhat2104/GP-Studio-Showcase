import { useCallback, useState } from 'react';
import { GlowCursor } from './components/effects/GlowCursor';
import { ParticleField } from './components/effects/ParticleField';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ContactSection } from './components/sections/ContactSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { HeroSection } from './components/sections/HeroSection';
import { ShowcaseGrid } from './components/sections/ShowcaseGrid';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import type { Language } from './types/studio';

const LANG_KEY = 'gp_studio_lang_v1';

function getInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'vi' || saved === 'en' || saved === 'ja') return saved;
  } catch {
    // ignore storage errors
  }
  return 'vi';
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const handleChangeLang = useCallback((next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#030712] text-slate-100">
        {/* Ambient radial glows */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="absolute -left-32 top-0 h-[460px] w-[460px] rounded-full bg-[#00f0ff]/[0.07] blur-[140px]" />
          <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#a855f7]/[0.07] blur-[150px]" />
          <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[#d9a466]/[0.06] blur-[140px]" />
        </div>

        <ParticleField />
        <GlowCursor />

        <Navbar lang={lang} onChangeLang={handleChangeLang} />

        <main className="relative z-10">
          <HeroSection lang={lang} />
          <ShowcaseGrid
            lang={lang}
            onSelectTemplateForContact={setSelectedTemplate}
          />
          <FeaturesSection lang={lang} />
          <ContactSection lang={lang} selectedTemplate={selectedTemplate} />
        </main>

        <Footer lang={lang} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
