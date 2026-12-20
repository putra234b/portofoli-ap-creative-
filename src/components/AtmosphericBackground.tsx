import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const PARTICLES_DESKTOP = [
  { top: '12%', left: '14%', size: 2.5, delay: '0s', dur: '11s', color: '#7dd3fc' },
  { top: '24%', left: '78%', size: 3, delay: '1.2s', dur: '14s', color: '#61c6ad' },
  { top: '38%', left: '42%', size: 2, delay: '2.5s', dur: '10s', color: '#b6e2c6' },
  { top: '52%', left: '88%', size: 2.5, delay: '0.8s', dur: '13s', color: '#7dd3fc' },
  { top: '66%', left: '22%', size: 3, delay: '3.1s', dur: '12s', color: '#61c6ad' },
  { top: '79%', left: '64%', size: 2, delay: '1.7s', dur: '15s', color: '#93c5fd' },
  { top: '86%', left: '34%', size: 2.5, delay: '4.0s', dur: '11s', color: '#b6e2c6' },
  { top: '18%', left: '54%', size: 2, delay: '2.2s', dur: '16s', color: '#60a5fa' },
  { top: '46%', left: '8%', size: 2.5, delay: '0.4s', dur: '13s', color: '#61c6ad' },
  { top: '72%', left: '92%', size: 2, delay: '3.6s', dur: '14s', color: '#7dd3fc' },
  { top: '30%', left: '28%', size: 1.5, delay: '1.9s', dur: '12s', color: '#ffffff' },
  { top: '60%', left: '52%', size: 1.5, delay: '2.9s', dur: '15s', color: '#ffffff' },
];

export function AtmosphericBackground() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const layerFarRef = useRef<HTMLDivElement>(null);
  const layerMidRef = useRef<HTMLDivElement>(null);
  const layerGeoRef = useRef<HTMLDivElement>(null);
  const pointerOrbRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Pause CSS animations automatically when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Lightweight GPU-only scroll parallax + subtle pointer glow on desktop
  useEffect(() => {
    if (reducedMotion) return;

    let rafScroll = 0;
    const isDesktop = window.innerWidth >= 768;

    const updateScroll = () => {
      const y = window.scrollY;
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / maxY));

      if (layerFarRef.current) {
        layerFarRef.current.style.transform = `translate3d(0, ${(-progress * 90).toFixed(1)}px, 0)`;
      }
      if (layerMidRef.current) {
        layerMidRef.current.style.transform = `translate3d(0, ${(-progress * 170).toFixed(1)}px, 0)`;
      }
      if (layerGeoRef.current) {
        layerGeoRef.current.style.transform = `translate3d(0, ${(-progress * 120).toFixed(1)}px, 0) rotate(${(progress * 18).toFixed(2)}deg)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafScroll);
      rafScroll = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafPointer = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (!isDesktop || !pointerOrbRef.current) return;
      cancelAnimationFrame(rafPointer);
      rafPointer = requestAnimationFrame(() => {
        const px = e.clientX;
        const py = e.clientY;
        pointerOrbRef.current!.style.transform = `translate3d(${px - 280}px, ${py - 280}px, 0)`;
      });
    };

    if (isDesktop) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafScroll);
      cancelAnimationFrame(rafPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040914] ${
        paused || reducedMotion ? 'anim-paused' : ''
      }`}
    >
      {/* Layer 1: Deep navy + royal blue + subtle tosca base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(29, 78, 216, 0.24) 0%, transparent 46%), radial-gradient(circle at 82% 24%, rgba(97, 198, 173, 0.14) 0%, transparent 42%), radial-gradient(circle at 50% 88%, rgba(37, 99, 235, 0.2) 0%, transparent 52%), linear-gradient(180deg, #040914 0%, #07142b 52%, #040914 100%)',
        }}
      />

      {/* Layer 2: Far parallax atmospheric glow orbs */}
      <div ref={layerFarRef} className="absolute inset-0 will-change-transform">
        <div
          className="atmo-orb-a absolute -top-[18vh] -right-[14vw] h-[72vh] w-[72vw] max-w-[960px] rounded-full opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(29, 78, 216, 0.14) 45%, transparent 72%)',
          }}
        />
        <div
          className="atmo-orb-b absolute top-[34vh] -left-[18vw] h-[66vh] w-[66vw] max-w-[880px] rounded-full opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(97, 198, 173, 0.26) 0%, rgba(10, 54, 40, 0.16) 44%, transparent 72%)',
          }}
        />
      </div>

      {/* Layer 3: Mid parallax cyan & pale green accents */}
      <div ref={layerMidRef} className="absolute inset-0 will-change-transform">
        <div
          className="atmo-orb-c hidden md:block absolute top-[58vh] right-[6vw] h-[48vh] w-[48vw] max-w-[680px] rounded-full opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(125, 211, 252, 0.24) 0%, rgba(182, 226, 198, 0.08) 48%, transparent 72%)',
          }}
        />
      </div>

      {/* Layer 4: Desktop subtle pointer-following light halo */}
      <div
        ref={pointerOrbRef}
        className="hidden lg:block absolute top-0 left-0 h-[560px] w-[560px] rounded-full opacity-35 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(97, 198, 173, 0.16) 0%, rgba(37, 99, 235, 0.08) 38%, transparent 70%)',
        }}
      />

      {/* Layer 5: Architectural fine grid texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #93c5fd 1px, transparent 1px), linear-gradient(to bottom, #93c5fd 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Layer 6: Subtle geometric rings & diagonal lines */}
      <div ref={layerGeoRef} className="hidden sm:flex absolute inset-0 items-center justify-center opacity-20 will-change-transform">
        <div className="atmo-spin h-[680px] w-[680px] lg:h-[920px] lg:w-[920px] rounded-full border border-dashed border-[#61c6ad]/30" />
        <div className="absolute h-[420px] w-[420px] lg:h-[580px] lg:w-[580px] rounded-full border border-[#7dd3fc]/20" />
      </div>

      {/* Layer 7: Sparse GPU-friendly fine particles (fewer on mobile via hidden md:block) */}
      <div className="absolute inset-0">
        {PARTICLES_DESKTOP.map((p, idx) => (
          <span
            key={idx}
            className={`atmo-particle absolute rounded-full ${idx >= 6 ? 'hidden md:block' : 'block'}`}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.dur,
              boxShadow: `0 0 8px ${p.color}`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
