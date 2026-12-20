import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../config/site';

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#showcase' },
  { label: 'Technology', href: '#toolbox' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Workflow', href: '#process' },
] as const;

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#040914]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-[#040914]/28 backdrop-blur-[4px] border-b border-white/[0.06]'
        }`}
      >
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#2563eb] via-[#7dd3fc] to-[#61c6ad] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Official logo inside crisp off-white contrast plate + dominant wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="brand-logo-plate inline-flex h-9 w-9 items-center justify-center rounded-[8px] p-1 transition-transform duration-200 group-hover:scale-[1.04]">
              <img
                src={siteConfig.logoMonogram}
                alt="AP Creative monogram"
                width={32}
                height={24}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#f4f6fb]">
              {siteConfig.brandName}
            </span>
          </a>

          {/* Zone 2: 5 clean single-line links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="nav-link-underline text-sm font-medium text-[#cbd5e1] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA / Mobile menu toggle */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="hidden lg:inline-flex items-center justify-center gap-1.5 rounded-md bg-[#2563eb] px-4 py-2 text-xs font-semibold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-[#1d4ed8] whitespace-nowrap shrink-0"
            >
              Start a Project
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#f4f6fb] transition-colors hover:bg-white/10"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation overlay with full official logo */}
      <div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#040914]/98 backdrop-blur-lg px-6 pb-9 pt-24 transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div>
          <div className="brand-logo-plate mb-8 inline-flex rounded-[12px] px-4 py-3">
            <img
              src={siteConfig.logoFull}
              alt="AP Creative official logo"
              width={160}
              height={108}
              className="h-14 w-auto object-contain"
            />
          </div>

          <nav aria-label="Mobile links" className="flex flex-col border-t border-white/12">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-[56px] items-center justify-between border-b border-white/12 py-3.5 text-left"
              >
                <span className="font-display text-2xl font-semibold tracking-tight text-[#f4f6fb]">
                  {item.label}
                </span>
                <span className="font-mono-tabular text-xs text-[#61c6ad]">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-[#2563eb] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="text-center text-xs text-[#9fb2d1]">
            {siteConfig.email} · {siteConfig.whatsappDisplay}
          </p>
        </div>
      </div>
    </>
  );
}
