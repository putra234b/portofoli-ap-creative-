import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { MobileFrame } from './BrowserPreview';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function MobileReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!;
      const section = sectionRef.current!;

      const getScrollAmount = () => {
        const overflow = track.scrollWidth - window.innerWidth + 96;
        return Math.max(0, overflow);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(400, getScrollAmount() * 1.1)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Mobile experience gallery"
      className="relative overflow-hidden bg-[#040914]/76 py-20 sm:py-24 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center text-[#f4f6fb] border-y border-white/10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-10 sm:mb-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#7dd3fc]">
              Responsive Craft
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-bold tracking-[-0.025em] leading-[1.06]">
              Designed for the palm of your hand.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.6] text-[#9fb2d1]">
            Real mobile captures at 390px width across all nine live websites. Swipe or scroll to explore every interface.
          </p>
        </div>
      </div>

      {/* Horizontal pinned rail on desktop; native snap carousel on mobile/tablet */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory lg:snap-none">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-7 px-5 sm:px-8 lg:px-12 pb-2 will-change-transform"
        >
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="snap-start flex w-[228px] sm:w-[248px] shrink-0 flex-col"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} live site`}
                className="group block transition-transform duration-300 ease-out hover:-translate-y-1.5"
              >
                <MobileFrame project={project} theme="dark" />
              </a>
              <div className="mt-4 flex items-start justify-between gap-2 border-t border-white/12 pt-3">
                <div className="min-w-0">
                  <span className="font-mono-tabular text-[11px] text-[#b6e2c6]">{project.index}</span>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#f4f6fb]">
                    {project.name}
                  </p>
                  <p className="truncate text-xs text-[#9fb2d1]">{project.category}</p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-[#dce9ff] transition-colors hover:bg-white/10"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
