import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { BrowserPreview, MobileFrame } from './BrowserPreview';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseProps {
  onNavigate: (targetId: string) => void;
}

function ProjectMeta({
  project,
  theme,
  compact = false,
}: {
  project: ProjectItem;
  theme: 'light' | 'dark';
  compact?: boolean;
}) {
  const isDark = theme === 'dark';
  const headingColor = isDark ? 'text-[#f4f6fb]' : 'text-[#091326]';
  const mutedColor = isDark ? 'text-[#b3c1d9]' : 'text-[#46546e]';
  const subtleColor = isDark ? 'text-[#8ea5cb]' : 'text-[#52607a]';
  const accentText = isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]';
  const ruleColor = isDark ? 'border-white/12' : 'border-[#091326]/12';
  const ctaClass = isDark
    ? 'bg-[#2563eb] text-white hover:bg-[#3b82f6]'
    : 'bg-[#091326] text-[#f4f6fb] hover:bg-[#1d4ed8]';

  return (
    <div className="flex flex-col">
      <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${subtleColor}`}>
        <span className={`font-mono-tabular font-medium ${accentText}`}>{project.index}</span>
        <span aria-hidden="true">·</span>
        <span>{project.category}</span>
        <span aria-hidden="true">·</span>
        <span>{project.language}</span>
      </div>

      <h3
        className={`mt-3 font-display font-bold tracking-[-0.025em] leading-[1.04] ${headingColor} ${
          compact ? 'text-[clamp(1.75rem,3vw,2.6rem)]' : 'text-[clamp(1.9rem,3.6vw,3.25rem)]'
        }`}
      >
        {project.name}
      </h3>

      <p className={`mt-4 max-w-[54ch] text-[15px] sm:text-base leading-[1.65] ${mutedColor}`}>
        {project.description}
      </p>

      <ul className={`mt-6 border-t ${ruleColor}`}>
        {project.features.map((feat) => (
          <li
            key={feat}
            className={`flex items-start gap-3 border-b py-2.5 text-sm leading-[1.45] ${ruleColor} ${mutedColor}`}
          >
            <span
              aria-hidden="true"
              className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${isDark ? 'bg-[#b6e2c6]' : 'bg-[#1d4ed8]'}`}
            />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5">
        <p className={`text-[11px] font-medium tracking-[0.06em] uppercase ${subtleColor}`}>
          Verified in project
        </p>
        <p className={`mt-1 text-xs sm:text-[13px] leading-[1.6] ${mutedColor}`}>
          {project.verifiedTech.join(' · ')}
        </p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-200 whitespace-nowrap ${ctaClass}`}
        >
          <span>Visit Website</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <span className={`font-mono-tabular text-[11px] ${subtleColor}`}>
          {project.iframeAllowed ? 'Live preview available' : 'Screenshot preview'}
        </span>
      </div>
    </div>
  );
}

function ProjectChapter({ project }: { project: ProjectItem }) {
  switch (project.layoutVariant) {
    /* 01 — Split editorial with overlapping mobile frame */
    case 'split-desktop-overlap':
      return (
        <article
          id={`project-${project.slug}`}
          className="light-surface relative scroll-mt-16 bg-[#f4f6fa] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="showcase-reveal lg:col-span-7">
                <div className="relative pb-6 sm:pb-10 lg:pr-12">
                  <div className="showcase-clip">
                    <BrowserPreview project={project} theme="light" priority />
                  </div>
                  <div className="hidden sm:block absolute -bottom-2 right-0 lg:right-2 w-[150px] md:w-[172px] lg:w-[186px]">
                    <MobileFrame project={project} theme="light" />
                  </div>
                </div>
              </div>
              <div className="showcase-reveal lg:col-span-5">
                <ProjectMeta project={project} theme="light" />
              </div>
            </div>
          </div>
        </article>
      );

    /* 02 — Dark navy inverted layout with narrative rail left */
    case 'dark-inverted-rail':
      return (
        <article
          id={`project-${project.slug}`}
          className="relative scroll-mt-16 bg-[#081226]/78 py-20 sm:py-28 lg:py-32 text-[#f4f6fb] border-y border-white/[0.06]"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="showcase-reveal order-2 lg:order-1 lg:col-span-5">
                <ProjectMeta project={project} theme="dark" />
              </div>
              <div className="showcase-reveal order-1 lg:order-2 lg:col-span-7">
                <div className="showcase-clip">
                  <BrowserPreview project={project} theme="dark" aspectClass="aspect-[16/10]" />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#9fb2d1]">
                  <span>Real desktop capture · 1440×900</span>
                  <span className="font-mono-tabular">02 / 09</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      );

    /* 03 — Wide centered editorial centerpiece with mobile companion */
    case 'wide-editorial-center':
      return (
        <article
          id={`project-${project.slug}`}
          className="light-surface relative scroll-mt-16 bg-[#ebf0f8] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="showcase-reveal mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex flex-wrap items-center gap-2.5 text-xs text-[#52607a]">
                  <span className="font-mono-tabular font-medium text-[#1d4ed8]">{project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.language}</span>
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.025em] leading-[1.03] text-[#091326]">
                  {project.name}
                </h3>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] w-fit items-center justify-center gap-2 rounded-md bg-[#091326] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="showcase-reveal showcase-clip">
              <BrowserPreview project={project} theme="light" aspectClass="aspect-[16/10]" />
            </div>

            <div className="showcase-reveal mt-10 grid grid-cols-1 gap-8 border-t border-[#091326]/12 pt-8 lg:grid-cols-12 lg:items-start">
              <p className="text-[15px] sm:text-base leading-[1.68] text-[#46546e] lg:col-span-5">
                {project.description}
              </p>
              <ul className="space-y-2.5 lg:col-span-4">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="lg:col-span-3 lg:text-right">
                <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#52607a]">
                  Verified in project
                </p>
                <p className="mt-1.5 text-xs leading-[1.65] text-[#46546e]">
                  {project.verifiedTech.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </article>
      );

    /* 04 — Sticky narrative left + stacked desktop & mobile right */
    case 'sticky-narrative-stack':
      return (
        <article
          id={`project-${project.slug}`}
          className="light-surface relative scroll-mt-16 bg-[#f4f6fa] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="showcase-reveal lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <ProjectMeta project={project} theme="light" />
                </div>
              </div>
              <div className="showcase-reveal lg:col-span-7 space-y-8">
                <div className="showcase-clip">
                  <BrowserPreview project={project} theme="light" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-t border-[#091326]/12 pt-8">
                  <div className="sm:col-span-5 flex justify-center sm:justify-start">
                    <div className="w-[210px] sm:w-[225px]">
                      <MobileFrame project={project} theme="light" />
                    </div>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#52607a]">
                      Mobile Viewport · 390×844
                    </p>
                    <p className="mt-2 text-sm leading-[1.68] text-[#46546e]">
                      Adapted for phone browsing with direct menu navigation, readable section spacing, and quick WhatsApp order access.
                    </p>
                    <p className="mt-3 font-mono-tabular text-xs text-[#52607a]">
                      Audit: {project.auditNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      );

    /* 05 — Royal-deep navy dominant frame */
    case 'royal-dominant-frame':
      return (
        <article
          id={`project-${project.slug}`}
          className="relative scroll-mt-16 bg-[#061229]/80 py-20 sm:py-28 lg:py-32 text-[#f4f6fb] border-y border-white/[0.06]"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="showcase-reveal lg:col-span-8">
                <div className="showcase-clip">
                  <BrowserPreview project={project} theme="dark" />
                </div>
              </div>
              <div className="showcase-reveal lg:col-span-4">
                <ProjectMeta project={project} theme="dark" compact />
              </div>
            </div>
          </div>
        </article>
      );

    /* 06 — Light editorial with baseline-offset mobile frame */
    case 'baseline-offset-pair':
      return (
        <article
          id={`project-${project.slug}`}
          className="light-surface relative scroll-mt-16 bg-[#f4f6fa] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="showcase-reveal order-2 lg:order-1 lg:col-span-4">
                <ProjectMeta project={project} theme="light" compact />
              </div>
              <div className="showcase-reveal order-1 lg:order-2 lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                  <div className="hidden sm:block sm:col-span-4">
                    <div className="mx-auto max-w-[215px]">
                      <MobileFrame project={project} theme="light" />
                    </div>
                  </div>
                  <div className="sm:col-span-8 showcase-clip">
                    <BrowserPreview project={project} theme="light" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      );

    /* 07 — Dark gallery spread */
    case 'dark-gallery-spread':
      return (
        <article
          id={`project-${project.slug}`}
          className="relative scroll-mt-16 bg-[#0b1730]/76 py-20 sm:py-28 lg:py-32 text-[#f4f6fb] border-y border-white/[0.06]"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="showcase-reveal mx-auto max-w-[1160px]">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="flex flex-wrap items-center gap-2.5 text-xs text-[#9fb2d1]">
                    <span className="font-mono-tabular font-medium text-[#7dd3fc]">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.language}</span>
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold tracking-[-0.025em] leading-[1.03] text-[#f4f6fb]">
                    {project.name}
                  </h3>
                </div>
                <span className="font-mono-tabular text-xs text-[#b6e2c6]">{project.displayUrl}</span>
              </div>

              <div className="showcase-clip">
                <BrowserPreview project={project} theme="dark" />
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/12 pt-8 md:grid-cols-12">
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-[1.68] text-[#b3c1d9]">{project.description}</p>
                  <p className="mt-4 text-xs text-[#8ea5cb]">
                    Verified in project: {project.verifiedTech.join(' · ')}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <ul className="space-y-2 text-sm text-[#cbd5e1]">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b6e2c6]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-2 flex md:justify-end items-start">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3b82f6] whitespace-nowrap"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>
      );

    /* 08 — Mobile-first asymmetric showcase */
    case 'mobile-first-asymmetric':
      return (
        <article
          id={`project-${project.slug}`}
          className="light-surface relative scroll-mt-16 bg-[#f4f6fa] py-20 sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="showcase-reveal lg:col-span-7">
                <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
                  <div className="w-[205px] shrink-0">
                    <MobileFrame project={project} theme="light" />
                  </div>
                  <div className="w-full min-w-0 flex-1 showcase-clip">
                    <BrowserPreview project={project} theme="light" />
                  </div>
                </div>
              </div>
              <div className="showcase-reveal lg:col-span-5">
                <ProjectMeta project={project} theme="light" />
              </div>
            </div>
          </div>
        </article>
      );

    /* 09 — Monumental dark closing showcase */
    case 'closing-monument':
    default:
      return (
        <article
          id={`project-${project.slug}`}
          className="relative scroll-mt-16 bg-[#050d1e]/80 py-20 sm:py-28 lg:py-36 text-[#f4f6fb] border-t border-white/[0.06]"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="showcase-reveal lg:col-span-5">
                <ProjectMeta project={project} theme="dark" />
              </div>
              <div className="showcase-reveal lg:col-span-7">
                <div className="showcase-clip">
                  <BrowserPreview project={project} theme="dark" />
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4 text-xs text-[#9fb2d1]">
                  <span>Closing showcase · {project.index} of 09</span>
                  <span>{project.auditNote}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      );
  }
}

export function Showcase({ onNavigate }: ShowcaseProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Verified project count animation (strictly factual: 9)
      if (counterRef.current) {
        if (reducedMotion) {
          counterRef.current.textContent = '09';
        } else {
          const counterObj = { val: 0 };
          gsap.to(counterObj, {
            val: PROJECTS.length,
            duration: 1.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: counterRef.current,
              start: 'top 90%',
              once: true,
            },
            onUpdate: () => {
              if (counterRef.current) {
                const n = Math.round(counterObj.val);
                counterRef.current.textContent = n < 10 ? `0${n}` : `${n}`;
              }
            },
          });
        }
      }

      if (reducedMotion) return;

      // Subtle reveal for each showcase chapter
      const reveals = wrapperRef.current!.querySelectorAll('.showcase-reveal');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Subtle clip-path curtain reveal on desktop previews
      if (window.innerWidth >= 768) {
        const clips = wrapperRef.current!.querySelectorAll('.showcase-clip');
        clips.forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(6% 0% 0% 0% round 14px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 14px)',
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div id="showcase" ref={wrapperRef} className="scroll-mt-16">
      {/* Showcase Header & Quick Index 01–09 */}
      <section className="light-surface bg-[#f4f6fa] border-b border-[#091326]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#1d4ed8]">
                Selected Portfolio
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.8rem)] font-bold tracking-[-0.03em] leading-[1.02] text-[#091326]">
                Real websites, captured directly from live deployments.
              </h2>
            </div>

            <div className="lg:col-span-5 flex items-end justify-between lg:justify-end gap-10">
              <div>
                <span
                  ref={counterRef}
                  className="block font-display font-bold font-mono-tabular text-[clamp(2.5rem,5vw,4rem)] leading-none text-[#091326]"
                >
                  09
                </span>
                <span className="mt-1.5 block text-xs text-[#46546e]">Live verified websites</span>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-[#091326]">Preview mode</p>
                <p className="mt-1 text-xs text-[#52607a]">
                  Real WebP captures by default.
                  <br />
                  Interactive live view on request.
                </p>
              </div>
            </div>
          </div>

          {/* Clickable Project Index (01–09) */}
          <nav
            aria-label="Project index jump links"
            className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 border-t border-l border-[#091326]/10"
          >
            {PROJECTS.map((project) => (
              <a
                key={project.slug}
                href={`#project-${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#project-${project.slug}`);
                }}
                className="group flex min-h-[68px] flex-col justify-between border-r border-b border-[#091326]/10 bg-white/60 p-3.5 transition-colors duration-200 hover:bg-[#091326] hover:text-white"
              >
                <span className="font-mono-tabular text-[11px] font-medium text-[#1d4ed8] group-hover:text-[#b6e2c6]">
                  {project.index}
                </span>
                <span className="mt-2 text-[11px] font-semibold leading-[1.25] text-[#091326] group-hover:text-white line-clamp-2">
                  {project.name}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* All 9 distinct showcase chapters */}
      {PROJECTS.map((project) => (
        <ProjectChapter key={project.slug} project={project} />
      ))}
    </div>
  );
}
