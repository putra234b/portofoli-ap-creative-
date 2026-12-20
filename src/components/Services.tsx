import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onNavigate: (targetId: string) => void;
}

export function Services({ onNavigate }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(1);

  const featured = SERVICES[0];
  const restServices = SERVICES.slice(1);
  const activeService = SERVICES[activeIndex] || featured;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = sectionRef.current!.querySelectorAll('.service-stagger');
      gsap.fromTo(
        rows,
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 scroll-mt-16 bg-[#050d1e]/80 py-24 sm:py-32 lg:py-36 text-[#f4f6fb]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="service-stagger flex flex-col gap-6 border-b border-white/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#7dd3fc]">
              Services
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold tracking-[-0.03em] leading-[1.03]">
              Eight disciplines, one focused standard.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-[1.65] text-[#9fb2d1]">
            Structured around real business websites—from first visual direction and menu flows to responsive implementation and launch readiness.
          </p>
        </div>

        {/* Non-uniform editorial composition: Large featured service + numbered list */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Featured service monument (sticky on desktop) */}
          <div className="service-stagger lg:col-span-5">
            <div className="lg:sticky lg:top-28 rounded-[14px] border border-white/15 bg-[#091630] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-medium text-[#b6e2c6]">
                  {featured.number} · Core Discipline
                </span>
              </div>

              <h3 className="mt-5 font-display text-[clamp(1.65rem,2.7vw,2.35rem)] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                {featured.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.68] text-[#b3c1d9]">
                {featured.description}
              </p>

              {'highlights' in featured && featured.highlights && (
                <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#dce9ff]">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b6e2c6]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Compact active discipline indicator (desktop) */}
              <div className="hidden lg:flex items-center justify-between mt-7 border-t border-white/12 pt-5">
                <div className="min-w-0 pr-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.06em] text-[#7dd3fc]">
                    Highlighting
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-white">
                    {activeService.title}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-medium text-[#b6e2c6] shrink-0">
                  {activeService.number} / 08
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('#contact')}
                className="group mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6] cursor-pointer"
              >
                <span>Discuss a project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Right: Editorial numbered list (02–08) */}
          <div className="lg:col-span-7 border-t border-white/12">
            {restServices.map((service, idx) => {
              const absoluteIdx = idx + 1;
              const isSelected = activeIndex === absoluteIdx;
              const isMobileOpen = mobileOpenIndex === absoluteIdx;

              return (
                <div
                  key={service.number}
                  className="service-stagger border-b border-white/12"
                  onMouseEnter={() => setActiveIndex(absoluteIdx)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(absoluteIdx);
                      setMobileOpenIndex((prev) => (prev === absoluteIdx ? null : absoluteIdx));
                    }}
                    aria-expanded={isMobileOpen}
                    className={`group flex w-full min-h-[82px] items-center justify-between gap-5 py-6 text-left transition-colors cursor-pointer ${
                      isSelected ? 'text-white' : 'text-[#cbd5e1] hover:text-white'
                    }`}
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8 min-w-0">
                      <span
                        className={`font-mono-tabular text-xs sm:text-sm shrink-0 transition-colors ${
                          isSelected ? 'text-[#b6e2c6]' : 'text-[#7dd3fc]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[1.15]">
                          {service.title}
                        </h3>
                        <p className="hidden lg:block mt-2 max-w-[58ch] text-sm leading-[1.6] text-[#9fb2d1]">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 text-[#7dd3fc]">
                      <span className="lg:hidden">
                        {isMobileOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                      </span>
                      <ArrowUpRight
                        className={`hidden lg:block h-5 w-5 transition-transform duration-200 ${
                          isSelected
                            ? 'translate-x-0.5 -translate-y-0.5 text-[#b6e2c6]'
                            : 'opacity-50 group-hover:opacity-100'
                        }`}
                      />
                    </span>
                  </button>

                  {/* Mobile expandable copy */}
                  {isMobileOpen && (
                    <div className="lg:hidden pb-6 pl-9 sm:pl-12 pr-2">
                      <p className="text-sm leading-[1.65] text-[#b3c1d9]">{service.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
