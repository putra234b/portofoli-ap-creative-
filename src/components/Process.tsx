import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORK_PROCESS } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'center 52%',
              scrub: 0.6,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      const items = sectionRef.current!.querySelectorAll('.process-step');
      gsap.fromTo(
        items,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="light-surface relative z-10 scroll-mt-16 bg-[#ebf1f5]/95 backdrop-blur-sm py-24 sm:py-32 text-[#091326] border-t border-[#091326]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#0a3628]">
            Workflow
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold tracking-[-0.03em] leading-[1.04]">
            Five stages from discovery to launch.
          </h2>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block relative mt-16">
          <div className="relative h-[2px] w-full bg-[#091326]/12" aria-hidden="true">
            <div
              ref={desktopLineRef}
              className="h-full w-full origin-left bg-[#1d4ed8] will-change-transform"
              style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
            />
          </div>

          <ol className="grid grid-cols-5 gap-8 pt-8">
            {WORK_PROCESS.map((stage) => (
              <li key={stage.step} className="process-step relative">
                <span
                  aria-hidden="true"
                  className="absolute -top-[39px] left-0 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#ebf0f8]"
                />
                <span className="font-mono-tabular text-xs font-medium text-[#1d4ed8]">
                  {stage.step}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#091326]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#46546e]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile / Tablet vertical timeline */}
        <div className="lg:hidden relative mt-12 pl-8">
          <div className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-[#091326]/12" aria-hidden="true">
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-[#1d4ed8] will-change-transform"
              style={{ transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)' }}
            />
          </div>

          <ol className="space-y-9">
            {WORK_PROCESS.map((stage) => (
              <li key={stage.step} className="process-step relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[#1d4ed8] bg-[#ebf0f8]"
                />
                <span className="font-mono-tabular text-xs font-medium text-[#1d4ed8]">
                  {stage.step}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#091326]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#46546e]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
