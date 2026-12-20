import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../config/site';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    number: '01',
    title: 'Creative Direction',
    description:
      'Every project starts with a distinct visual tone shaped around the brand identity rather than a reused agency template.',
  },
  {
    number: '02',
    title: 'Thoughtful Design',
    description:
      'Typographic hierarchy, controlled whitespace, and intentional mobile layouts keep every page calm and easy to navigate.',
  },
  {
    number: '03',
    title: 'Digital Execution',
    description:
      'Clean responsive implementation translates design decisions into fast, reliable experiences across desktop and mobile.',
  },
] as const;

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const fades = sectionRef.current!.querySelectorAll('.about-fade');
      const lines = sectionRef.current!.querySelectorAll('.about-line-draw');
      const hl = sectionRef.current!.querySelector('.about-highlight');

      gsap.fromTo(
        fades,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );

      if (hl) {
        gsap.fromTo(
          hl,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: hl,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="light-surface relative z-10 scroll-mt-16 bg-[#f4f7f8]/95 backdrop-blur-sm py-24 sm:py-32 lg:py-36 text-[#091326]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Section label + official transparent logo directly on light surface */}
          <div className="lg:col-span-4 space-y-6">
            <p className="about-fade text-xs font-medium tracking-[0.08em] uppercase text-[#1d4ed8]">
              About AP Creative
            </p>
            <div className="about-fade pt-2">
              <img
                src={siteConfig.logoFull}
                alt="AP Creative official logo"
                width={200}
                height={134}
                loading="lazy"
                className="h-24 sm:h-28 w-auto object-contain"
              />
            </div>
          </div>

          {/* Right: Exact headline + description + 3 principles */}
          <div className="lg:col-span-8">
            <h2 className="about-fade font-display font-bold tracking-[-0.03em] leading-[1.04] text-[#091326] text-[clamp(2rem,4.4vw,3.8rem)]">
              CREATIVE THINKING.{' '}
              <span className="relative inline-block">
                <span className="text-[#0a3628]">DIGITAL EXECUTION.</span>
                <span
                  aria-hidden="true"
                  className="about-highlight absolute left-0 right-0 -bottom-1 h-[4px] origin-left bg-[#61c6ad]"
                />
              </span>
            </h2>

            <p className="about-fade mt-7 max-w-[58ch] text-[16px] sm:text-[18px] leading-[1.7] text-[#334155]">
              We believe every business deserves a digital presence that reflects its identity. AP Creative combines creative direction, thoughtful design, and website development to transform ideas into meaningful digital experiences.
            </p>

            <div className="mt-14 grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-8">
              {PRINCIPLES.map((item) => (
                <div key={item.number} className="about-fade">
                  <div
                    className="about-line-draw mb-5 h-[1px] w-full origin-left bg-[#0a3628]/25"
                    aria-hidden="true"
                  />
                  <span className="font-mono-tabular text-xs font-medium text-[#1d4ed8]">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#091326]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.65] text-[#43526b]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
