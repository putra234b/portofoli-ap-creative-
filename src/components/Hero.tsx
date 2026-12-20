import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { siteConfig } from '../config/site';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (targetId: string) => void;
  ready: boolean;
}

export function Hero({ onNavigate, ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!ready || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const reveals = sectionRef.current!.querySelectorAll('.hero-reveal');
      const brandEl = sectionRef.current!.querySelector('.hero-brand-reveal');
      const highlightBar = sectionRef.current!.querySelector('.hero-highlight-bar');

      if (reducedMotion) {
        gsap.set([brandEl, reveals], { y: 0, opacity: 1, filter: 'none' });
        if (highlightBar) gsap.set(highlightBar, { scaleX: 1 });
        return;
      }

      const isDesktop = window.innerWidth >= 768;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (brandEl) {
        tl.fromTo(
          brandEl,
          { y: 34, opacity: 0, filter: isDesktop ? 'blur(8px)' : 'none' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.72, clearProps: 'filter' }
        );
      }

      tl.fromTo(
        reveals,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62, stagger: 0.08 },
        '-=0.38'
      );

      if (highlightBar) {
        tl.fromTo(
          highlightBar,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: 'power2.out' },
          '-=0.35'
        );
      }

      if (isDesktop && frameRef.current) {
        gsap.to(frameRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  const featuredLead = PROJECTS[0];
  const featuredSecond = PROJECTS[6];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 min-h-[100svh] flex flex-col justify-between pt-24 pb-10 sm:pt-28 lg:pt-30 text-[#f4f6fb]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Official Logo + Dominant AP CREATIVE Wordmark + Exact Headline + CTAs */}
          <div className="lg:col-span-8">
            {/* Official logo placed on crisp off-white contrast plate */}
            <div className="hero-reveal mb-6 inline-flex items-center gap-4">
              <div className="brand-logo-plate inline-flex items-center justify-center rounded-[12px] px-4 py-2.5 sm:px-5 sm:py-3">
                <img
                  src={siteConfig.logoFull}
                  alt="AP Creative official logo"
                  width={152}
                  height={102}
                  fetchPriority="high"
                  className="h-11 sm:h-14 w-auto object-contain"
                />
              </div>
              <span className="hidden sm:inline-block h-8 w-[1px] bg-white/15" aria-hidden="true" />
              <span className="hidden sm:inline-block text-xs font-medium tracking-[0.06em] text-[#b6c4dc]">
                Official Digital Portfolio
              </span>
            </div>

            {/* Most dominant typographic element: AP CREATIVE */}
            <div className="overflow-hidden pb-1">
              <p className="hero-brand-reveal font-display font-extrabold tracking-[-0.04em] leading-[0.92] text-[clamp(3.15rem,9vw,7.4rem)] text-white will-change-transform">
                <span className="relative inline-block">
                  <span>AP </span>
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(110deg, #f4f6fb 15%, #7dd3fc 58%, #61c6ad 100%)',
                    }}
                  >
                    CREATIVE
                  </span>
                  <span
                    aria-hidden="true"
                    className="hero-highlight-bar absolute left-0 right-0 -bottom-1 h-[4px] sm:h-[6px] origin-left bg-gradient-to-r from-[#2563eb] via-[#7dd3fc] to-[#61c6ad]"
                  />
                </span>
              </p>
            </div>

            {/* Exact mandated headline */}
            <h1 className="hero-reveal mt-6 max-w-[24ch] font-display font-semibold tracking-[-0.024em] leading-[1.1] text-[#e8eef9] text-[clamp(1.4rem,2.7vw,2.35rem)]">
              WE BUILD DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD.
            </h1>

            {/* Exact mandated supporting text */}
            <p className="hero-reveal mt-4 max-w-[54ch] text-[15px] sm:text-[17px] leading-[1.64] text-[#b6c4dc]">
              Transforming business ideas into distinctive digital experiences through custom website design and development.
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('#showcase')}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-md bg-[#2563eb] px-6 py-3 text-xs sm:text-sm font-semibold tracking-[0.04em] text-white transition-all duration-200 hover:bg-[#1d4ed8] whitespace-nowrap cursor-pointer"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-[#61c6ad]/45 bg-[#07162d]/65 px-6 py-3 text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#f4f6fb] backdrop-blur-sm transition-colors duration-200 hover:border-[#61c6ad] hover:bg-[#0d2240]/85 whitespace-nowrap cursor-pointer"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="h-4 w-4 text-[#61c6ad] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right: Layered real live preview composition */}
          <div ref={frameRef} className="hero-reveal relative lg:col-span-4 will-change-transform">
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              <div className="hidden sm:block absolute -top-7 -left-6 w-[76%] aspect-[16/10] overflow-hidden rounded-[10px] border border-[#61c6ad]/25 bg-[#0a162e] shadow-2xl opacity-75">
                {featuredSecond.screenshotDesktop800 && (
                  <img
                    src={featuredSecond.screenshotDesktop800}
                    alt={`${featuredSecond.name} website preview`}
                    width={800}
                    height={500}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate(`#project-${featuredLead.slug}`)}
                aria-label={`Jump to featured project ${featuredLead.name}`}
                className="group relative block w-full overflow-hidden rounded-[12px] border border-white/20 bg-[#081226]/90 text-left shadow-[0_26px_72px_rgba(0,0,0,0.6)] cursor-pointer sm:mt-10"
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#061024] px-3.5 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[#9fb2d1] truncate max-w-[200px]">
                    {featuredLead.displayUrl}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-[#0a152a]">
                  {featuredLead.screenshotDesktop800 && (
                    <img
                      src={featuredLead.screenshotDesktop800}
                      alt={`${featuredLead.name} live desktop capture`}
                      width={800}
                      height={500}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="flex items-center justify-between border-t border-white/10 bg-[#071124] px-4 py-3">
                  <div>
                    <p className="font-mono-tabular text-[11px] text-[#7dd3fc]">Featured · 01</p>
                    <p className="text-sm font-semibold text-[#f4f6fb]">{featuredLead.name}</p>
                  </div>
                  <span className="text-xs font-medium text-[#61c6ad] group-hover:underline">View case</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between border-t border-white/12 px-5 pt-5 sm:px-8 lg:px-12 text-xs text-[#9fb2d1]">
        <span>9 live client websites · Real captures</span>
        <button
          type="button"
          onClick={() => onNavigate('#showcase')}
          className="inline-flex items-center gap-2 text-[#cbd5e1] hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
