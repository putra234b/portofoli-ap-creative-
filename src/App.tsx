/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LivePreviewProvider } from './context/LivePreviewContext';
import { useReducedMotion } from './hooks/useReducedMotion';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { MobileReel } from './components/MobileReel';
import { About } from './components/About';
import { Services } from './components/Services';
import { TechEcosystem3D } from './components/TechEcosystem3D';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { siteConfig } from './config/site';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [curtainHidden, setCurtainHidden] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Brief official logo loading reveal (max ~1.1s total, skipped for reduced-motion)
  useEffect(() => {
    if (reducedMotion || introDone) {
      setIntroDone(true);
      setCurtainHidden(true);
      return;
    }

    const t1 = window.setTimeout(() => setIntroDone(true), 760);
    const t2 = window.setTimeout(() => setCurtainHidden(true), 1240);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion, introDone]);

  // Lenis smooth scrolling synced with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (targetId: string) => {
      if (targetId === '#top') {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const id = targetId.replace(/^#/, '');
      const el = document.getElementById(id);
      if (!el) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -64, duration: 0.95 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion]
  );

  return (
    <LivePreviewProvider>
      <div className="relative min-h-screen bg-[#040914] text-[#f4f6fb]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Fixed multi-layer animated atmospheric background behind all sections */}
        <AtmosphericBackground />

        {/* Official logo loading screen reveal (<= 1.2s) */}
        {!curtainHidden && (
          <div
            aria-hidden="true"
            className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#040914] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
              introDone ? '-translate-y-full pointer-events-none' : 'translate-y-0'
            }`}
          >
            <div className="brand-logo-plate rounded-[16px] px-7 py-5 shadow-[0_0_50px_rgba(97,198,173,0.22)]">
              <img
                src={siteConfig.logoFull}
                alt=""
                width={180}
                height={120}
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </div>
            <div className="mt-6 h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-full origin-left bg-gradient-to-r from-[#2563eb] via-[#7dd3fc] to-[#61c6ad] animate-[pulse_0.8s_ease-in-out_infinite]" />
            </div>
          </div>
        )}

        <Navbar onNavigate={handleNavigate} />

        <main id="main-content" className="relative z-10">
          <Hero onNavigate={handleNavigate} ready={introDone} />
          <Showcase onNavigate={handleNavigate} />
          <MobileReel />
          <About />
          <TechEcosystem3D onNavigate={handleNavigate} />
          <Services onNavigate={handleNavigate} />
          <Process />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </LivePreviewProvider>
  );
}
