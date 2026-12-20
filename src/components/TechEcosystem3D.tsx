import { useEffect, useRef, useState } from 'react';
import {
  siCloudflare,
  siCss,
  siExpress,
  siFigma,
  siFontawesome,
  siGit,
  siGithub,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNginx,
  siNodedotjs,
  siNpm,
  siPhp,
  siPostgresql,
  siPostman,
  siPwa,
  siPython,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  type SimpleIcon,
} from 'simple-icons';
import { PROJECTS, getVerifiedTechSummary } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

type TechGroup = 'Languages' | 'Backend & DB' | 'Tools' | 'Cloud' | 'Project Stack';

interface TechNode {
  id: string;
  label: string;
  group: TechGroup;
  color: string;
  icon?: SimpleIcon;
  localSvg?: string;
  zDepth: number;
  rx: number;
  ry: number;
  dur: string;
  delay: string;
  amp: string;
  /** Desktop coordinates (% inside stage) */
  x: number;
  y: number;
  verifiedInProjects?: boolean;
  /** Show in lighter mobile 3D stage */
  mobileCore?: boolean;
}

const TECH_NODES: TechNode[] = [
  // Row 1 (upper arc)
  { id: 'html5', label: 'HTML5', group: 'Languages', color: '#E34F26', icon: siHtml5, zDepth: 26, rx: 6, ry: -8, dur: '6.8s', delay: '0.1s', amp: '-8px', x: 8, y: 14, mobileCore: true },
  { id: 'css3', label: 'CSS3', group: 'Languages', color: '#663399', icon: siCss, zDepth: 44, rx: -5, ry: 7, dur: '7.4s', delay: '0.8s', amp: '-10px', x: 20, y: 11, verifiedInProjects: true, mobileCore: true },
  { id: 'js', label: 'JavaScript', group: 'Languages', color: '#F7DF1E', icon: siJavascript, zDepth: 62, rx: 5, ry: -6, dur: '6.2s', delay: '0.4s', amp: '-9px', x: 34, y: 16, mobileCore: true },
  { id: 'ts', label: 'TypeScript', group: 'Languages', color: '#3178C6', icon: siTypescript, zDepth: 56, rx: -6, ry: 9, dur: '7.8s', delay: '1.1s', amp: '-10px', x: 49, y: 11, mobileCore: true },
  { id: 'react', label: 'React', group: 'Project Stack', color: '#61DAFB', icon: siReact, zDepth: 78, rx: 4, ry: -5, dur: '6.5s', delay: '0.2s', amp: '-11px', x: 64, y: 16, verifiedInProjects: true, mobileCore: true },
  { id: 'vite', label: 'Vite', group: 'Project Stack', color: '#8B7BFF', icon: siVite, zDepth: 48, rx: -7, ry: 6, dur: '7.1s', delay: '1.4s', amp: '-8px', x: 78, y: 11, verifiedInProjects: true, mobileCore: true },
  { id: 'tailwind', label: 'Tailwind CSS', group: 'Project Stack', color: '#38BDF8', icon: siTailwindcss, zDepth: 64, rx: 6, ry: -10, dur: '6.9s', delay: '0.6s', amp: '-10px', x: 91, y: 16, verifiedInProjects: true, mobileCore: true },

  // Row 2 (mid-depth core)
  { id: 'java', label: 'Java', group: 'Languages', color: '#5382A1', localSvg: '/brand/tech/java.svg', zDepth: 34, rx: -4, ry: 8, dur: '8.2s', delay: '0.5s', amp: '-8px', x: 6, y: 39 },
  { id: 'python', label: 'Python', group: 'Languages', color: '#3776AB', icon: siPython, zDepth: 50, rx: 5, ry: -7, dur: '7.6s', delay: '1.6s', amp: '-9px', x: 18, y: 35 },
  { id: 'php', label: 'PHP', group: 'Languages', color: '#8892BF', icon: siPhp, zDepth: 28, rx: -6, ry: 5, dur: '8.0s', delay: '0.9s', amp: '-8px', x: 30, y: 41 },
  { id: 'node', label: 'Node.js', group: 'Backend & DB', color: '#5FA04E', icon: siNodedotjs, zDepth: 72, rx: 4, ry: -6, dur: '6.6s', delay: '0.3s', amp: '-11px', x: 43, y: 36, mobileCore: true },
  { id: 'express', label: 'Express.js', group: 'Backend & DB', color: '#E2E8F0', icon: siExpress, zDepth: 52, rx: -5, ry: 7, dur: '7.2s', delay: '1.2s', amp: '-9px', x: 57, y: 40, verifiedInProjects: true, mobileCore: true },
  { id: 'mysql', label: 'MySQL', group: 'Backend & DB', color: '#4479A1', icon: siMysql, zDepth: 38, rx: 6, ry: -8, dur: '8.4s', delay: '0.7s', amp: '-8px', x: 70, y: 35 },
  { id: 'postgres', label: 'PostgreSQL', group: 'Backend & DB', color: '#699ECA', icon: siPostgresql, zDepth: 60, rx: -4, ry: 8, dur: '7.0s', delay: '1.5s', amp: '-9px', x: 83, y: 41, mobileCore: true },
  { id: 'mongodb', label: 'MongoDB', group: 'Backend & DB', color: '#47A248', icon: siMongodb, zDepth: 42, rx: 5, ry: -9, dur: '7.9s', delay: '0.2s', amp: '-8px', x: 93, y: 37 },

  // Row 3 (lower spatial plane)
  { id: 'sqlite', label: 'SQLite', group: 'Backend & DB', color: '#7DD3FC', icon: siSqlite, zDepth: 30, rx: 6, ry: 6, dur: '7.7s', delay: '1.0s', amp: '-8px', x: 10, y: 63 },
  { id: 'git', label: 'Git', group: 'Tools', color: '#F05032', icon: siGit, zDepth: 50, rx: -5, ry: -7, dur: '6.8s', delay: '0.4s', amp: '-9px', x: 22, y: 60 },
  { id: 'github', label: 'GitHub', group: 'Tools', color: '#F8FAFC', icon: siGithub, zDepth: 66, rx: 4, ry: 8, dur: '7.3s', delay: '1.3s', amp: '-10px', x: 35, y: 64, mobileCore: true },
  { id: 'vscode', label: 'VS Code', group: 'Tools', color: '#007ACC', localSvg: '/brand/tech/vscode.svg', zDepth: 58, rx: -6, ry: -5, dur: '6.9s', delay: '0.6s', amp: '-9px', x: 48, y: 60, mobileCore: true },
  { id: 'figma', label: 'Figma', group: 'Tools', color: '#F24E1E', icon: siFigma, zDepth: 70, rx: 5, ry: 7, dur: '6.4s', delay: '0.1s', amp: '-10px', x: 61, y: 64, mobileCore: true },
  { id: 'postman', label: 'Postman', group: 'Tools', color: '#FF6C37', icon: siPostman, zDepth: 40, rx: -4, ry: -8, dur: '8.1s', delay: '1.7s', amp: '-8px', x: 74, y: 60 },
  { id: 'npm', label: 'npm', group: 'Tools', color: '#CB3837', icon: siNpm, zDepth: 34, rx: 7, ry: 5, dur: '7.5s', delay: '0.9s', amp: '-8px', x: 87, y: 63 },

  // Row 4 (cloud & deployment horizon)
  { id: 'fa', label: 'Font Awesome', group: 'Project Stack', color: '#538DD7', icon: siFontawesome, zDepth: 28, rx: 4, ry: -5, dur: '8.5s', delay: '1.8s', amp: '-7px', x: 14, y: 84, verifiedInProjects: true },
  { id: 'cloudflare', label: 'Cloudflare', group: 'Cloud', color: '#F38020', icon: siCloudflare, zDepth: 74, rx: -5, ry: 6, dur: '6.7s', delay: '0.5s', amp: '-9px', x: 28, y: 86, verifiedInProjects: true, mobileCore: true },
  { id: 'vercel', label: 'Vercel', group: 'Cloud', color: '#F8FAFC', icon: siVercel, zDepth: 52, rx: 4, ry: -7, dur: '7.2s', delay: '1.1s', amp: '-8px', x: 43, y: 83 },
  { id: 'gcp', label: 'Google Cloud', group: 'Cloud', color: '#4285F4', icon: siGooglecloud, zDepth: 62, rx: -6, ry: 5, dur: '7.0s', delay: '0.3s', amp: '-9px', x: 58, y: 86 },
  { id: 'nginx', label: 'Nginx', group: 'Project Stack', color: '#009639', icon: siNginx, zDepth: 46, rx: 5, ry: -6, dur: '7.8s', delay: '1.4s', amp: '-8px', x: 72, y: 83, verifiedInProjects: true },
  { id: 'pwa', label: 'PWA', group: 'Project Stack', color: '#61C6AD', icon: siPwa, zDepth: 38, rx: -4, ry: 8, dur: '8.3s', delay: '0.7s', amp: '-7px', x: 85, y: 85, verifiedInProjects: true },
];

const FILTERS: Array<'All' | TechGroup> = ['All', 'Languages', 'Backend & DB', 'Tools', 'Cloud', 'Project Stack'];

interface TechEcosystem3DProps {
  onNavigate: (targetId: string) => void;
}

export function TechEcosystem3D({ onNavigate }: TechEcosystem3DProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stagePlaneRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'All' | TechGroup>('All');
  const [hoveredNode, setHoveredNode] = useState<TechNode | null>(null);

  const verifiedSummary = getVerifiedTechSummary();
  const [selectedVerified, setSelectedVerified] = useState<string>(verifiedSummary[0]?.name ?? 'CSS3');
  const activeVerified = verifiedSummary.find((t) => t.name === selectedVerified) || null;
  const matchingProjects = activeVerified
    ? PROJECTS.filter((p) => activeVerified.projectSlugs.includes(p.slug))
    : [];

  // Pause 3D animations when scrolled out of viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Desktop mouse-driven 3D perspective tilt
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stagePlaneRef.current || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    stagePlaneRef.current.style.transform = `rotateY(${(nx * 14).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (!stagePlaneRef.current) return;
    stagePlaneRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  const filteredMobileNodes =
    activeFilter === 'All'
      ? TECH_NODES
      : TECH_NODES.filter((n) => n.group === activeFilter);

  const shouldPause = reducedMotion || !inView;

  return (
    <section
      id="toolbox"
      ref={sectionRef}
      className={`relative z-10 scroll-mt-16 overflow-x-clip bg-[#050f22]/90 py-24 sm:py-32 text-[#f4f6fb] border-y border-white/10 ${
        shouldPause ? 'anim-paused' : ''
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-10 border-b border-white/12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#61c6ad]">
              Technology Ecosystem
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-bold tracking-[-0.03em] leading-[1.03]">
              Built across a living 3D stack.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] leading-[1.65] text-[#b6c4dc]">
            Move your pointer across the field to shift depth. Verified project technologies and the broader studio toolbox are strictly separated below.
          </p>
        </div>

        {/* Category filter bar (interactive buttons) */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technologies">
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#61c6ad] bg-[#61c6ad] text-[#052319]'
                      : 'border-white/15 bg-white/[0.04] text-[#cbd5e1] hover:border-[#7dd3fc] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="min-h-[24px] text-xs text-[#b6c4dc]">
            {hoveredNode ? (
              <span>
                <strong className="text-white">{hoveredNode.label}</strong>
                <span className="mx-2 text-white/30">·</span>
                <span>{hoveredNode.group}</span>
                {hoveredNode.verifiedInProjects && (
                  <>
                    <span className="mx-2 text-white/30">·</span>
                    <span className="text-[#61c6ad]">Verified in live audit</span>
                  </>
                )}
              </span>
            ) : (
              <span>Studio toolbox · Hover or tap any icon</span>
            )}
          </div>
        </div>

        {/* DESKTOP: True 3D Floating Perspective Field */}
        <div
          className="hidden lg:block tech-stage-3d relative mt-10 h-[610px] w-full rounded-[18px] border border-white/12 bg-gradient-to-b from-[#071530]/75 via-[#061126]/85 to-[#040914]/92 overflow-hidden"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {/* Ambient radial glow floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 28% 30%, rgba(37, 99, 235, 0.24) 0%, transparent 45%), radial-gradient(circle at 74% 62%, rgba(97, 198, 173, 0.22) 0%, transparent 46%), radial-gradient(ellipse at 50% 100%, rgba(125, 211, 252, 0.14) 0%, transparent 55%)',
            }}
          />

          {/* Subtle perspective horizon lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(125,211,252,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(97,198,173,0.28) 1px, transparent 1px)',
              backgroundSize: '64px 36px',
              transform: 'perspective(500px) rotateX(68deg) translateY(30%)',
              transformOrigin: 'center bottom',
            }}
          />

          <div
            ref={stagePlaneRef}
            className="tech-preserve-3d relative h-full w-full transition-transform duration-300 ease-out"
          >
            {TECH_NODES.map((node) => {
              const isDimmed = activeFilter !== 'All' && node.group !== activeFilter;
              const isHovered = hoveredNode?.id === node.id;

              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onFocus={() => setHoveredNode(node)}
                  onBlur={() => setHoveredNode(null)}
                  aria-label={`${node.label} — ${node.group}${node.verifiedInProjects ? ' (verified in projects)' : ''}`}
                  className={`tech-float-node group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none transition-opacity duration-300 ${
                    isDimmed ? 'opacity-18' : 'opacity-100'
                  }`}
                  style={
                    {
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      '--z-depth': `${node.zDepth}px`,
                      '--rx': `${node.rx}deg`,
                      '--ry': `${node.ry}deg`,
                      '--float-dur': node.dur,
                      '--float-delay': node.delay,
                      '--float-amp': node.amp,
                      zIndex: isHovered ? 40 : Math.round(node.zDepth / 4),
                    } as React.CSSProperties
                  }
                >
                  <div
                    className={`tech-card-face relative flex h-16 w-16 items-center justify-center rounded-[14px] border bg-[#0b1936]/90 backdrop-blur-md ${
                      isHovered
                        ? 'scale-115 border-[#61c6ad]'
                        : node.verifiedInProjects
                        ? 'border-[#61c6ad]/40'
                        : 'border-white/15'
                    }`}
                  >
                    {node.icon ? (
                      <svg
                        role="img"
                        viewBox="0 0 24 24"
                        className="h-8 w-8"
                        fill={node.color}
                        aria-hidden="true"
                      >
                        <path d={node.icon.path} />
                      </svg>
                    ) : node.localSvg ? (
                      <img
                        src={node.localSvg}
                        alt=""
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                    ) : null}

                    {/* Floating tooltip label */}
                    <span
                      className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-[#040914]/95 border border-white/15 px-2 py-0.5 text-[11px] font-medium text-white shadow-lg transition-all duration-200 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                      }`}
                    >
                      {node.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE / TABLET: Lighter touch-friendly 3D grid */}
        <div className="lg:hidden mt-8 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3.5 tech-stage-3d">
          {filteredMobileNodes.map((node) => {
            const isSelected = hoveredNode?.id === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setHoveredNode(isSelected ? null : node)}
                aria-label={`${node.label} — ${node.group}`}
                className={`flex min-h-[92px] flex-col items-center justify-center gap-2 rounded-[12px] border p-3 transition-transform duration-200 active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'border-[#61c6ad] bg-[#0d2342] shadow-[0_0_22px_rgba(97,198,173,0.22)]'
                    : node.verifiedInProjects
                    ? 'border-[#61c6ad]/30 bg-[#081630]/90'
                    : 'border-white/12 bg-[#081630]/80'
                }`}
              >
                {node.icon ? (
                  <svg role="img" viewBox="0 0 24 24" className="h-7 w-7" fill={node.color} aria-hidden="true">
                    <path d={node.icon.path} />
                  </svg>
                ) : node.localSvg ? (
                  <img src={node.localSvg} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                ) : null}
                <span className="text-[11px] font-medium leading-tight text-[#e2e8f0] text-center">
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Explicit Separation: Verified in projects vs Studio toolbox note */}
        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/12 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Verified in projects
            </h3>
            <p className="mt-1.5 text-xs text-[#9fb2d1]">
              Only technologies confirmed via HTTP headers, manifests, and rendered page inspection across the 9 live websites.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {verifiedSummary.map((item) => {
                const isActive = selectedVerified === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedVerified(item.name)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#61c6ad] bg-[#61c6ad] text-[#052319]'
                        : 'border-white/15 bg-white/[0.04] text-[#e2e8f0] hover:border-[#7dd3fc]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className={`font-mono-tabular text-[11px] ${isActive ? 'text-[#052319]/80' : 'text-[#7dd3fc]'}`}>
                      {item.count}/9
                    </span>
                  </button>
                );
              })}
            </div>

            {activeVerified && (
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4">
                {matchingProjects.map((project) => (
                  <a
                    key={project.slug}
                    href={`#project-${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#project-${project.slug}`);
                    }}
                    className="text-sm font-medium text-[#7dd3fc] hover:text-[#61c6ad] underline-offset-4 hover:underline"
                  >
                    {project.index} · {project.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/12 pt-6 lg:pt-0 lg:pl-8">
            <h3 className="font-display text-lg font-bold text-white">Studio toolbox</h3>
            <p className="mt-2 text-xs sm:text-[13px] leading-[1.68] text-[#9fb2d1]">
              The 3D ecosystem above represents the general set of languages, databases, tools, and cloud platforms used by AP Creative — not every technology is applied to every project.
            </p>
            <p className="mt-4 text-[11px] leading-[1.6] text-[#7e95bc]">
              Technology icons provided by Simple Icons (CC0) and Devicon (MIT). Trademarks belong to their respective owners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
