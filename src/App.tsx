import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  COMMERCIAL_CONFIG,
  NAV_SECTIONS,
  OFFICIAL_COLORS,
  OfficialColorOption,
} from './config/ev2Specs';
import { EditorialHeader } from './components/EditorialHeader';
import { CalibratedRuler } from './components/CalibratedRuler';
import { HeroSection } from './components/HeroSection';
import { InteractiveShowroom } from './components/InteractiveShowroom';
import { CabinGallery } from './components/CabinGallery';
import { OfficialSpecSheet } from './components/OfficialSpecSheet';
import { ClosingBand } from './components/ClosingBand';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedColor, setSelectedColor] = useState<OfficialColorOption>(OFFICIAL_COLORS[0]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    const updateScrollMetrics = () => {
      const scrollTop = window.scrollY;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.max(0, Math.min(1, scrollTop / docHeight)));

      const offset = 180;
      let current = NAV_SECTIONS[0].id;
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    updateScrollMetrics();
    window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    window.addEventListener('resize', updateScrollMetrics);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('resize', updateScrollMetrics);
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const whatsappHref = useMemo(() => {
    const msg = `${COMMERCIAL_CONFIG.whatsappBaseMessage} Color de interés: ${selectedColor.name}.`;
    return `https://wa.me/${COMMERCIAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }, [selectedColor]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-200">
      <EditorialHeader
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onNavigate={handleNavigate}
        onPrint={handlePrint}
        whatsappHref={whatsappHref}
      />

      <CalibratedRuler
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection
          theme={theme}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          onNavigate={handleNavigate}
        />

        <InteractiveShowroom
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          whatsappHref={whatsappHref}
        />

        <CabinGallery />

        <OfficialSpecSheet onPrint={handlePrint} />
      </main>

      <ClosingBand
        selectedColor={selectedColor}
        whatsappHref={whatsappHref}
        onPrint={handlePrint}
        onNavigate={handleNavigate}
      />

      <FloatingWhatsApp href={whatsappHref} />
    </div>
  );
};

export default App;
