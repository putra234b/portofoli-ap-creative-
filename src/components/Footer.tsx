import { Mail, MessageSquare } from 'lucide-react';
import { getEmailHref, getWhatsAppHref, siteConfig } from '../config/site';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Work', href: '#showcase' },
  { label: 'Technology', href: '#toolbox' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Workflow', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const emailHref = getEmailHref(siteConfig);
  const waHref = getWhatsAppHref(siteConfig);
  const activeSocials = siteConfig.socials.filter((s) => s.url.trim().length > 0);

  return (
    <footer className="relative z-10 border-t border-white/12 bg-[#040914]/95 py-14 text-[#9fb2d1]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          {/* Brand signature with official logo plate */}
          <div className="md:col-span-5 flex items-center gap-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#top');
              }}
              className="brand-logo-plate inline-flex h-14 w-20 shrink-0 items-center justify-center rounded-[10px] p-2"
            >
              <img
                src={siteConfig.logoFull}
                alt="AP Creative official logo"
                width={64}
                height={44}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </a>
            <div>
              <p className="font-display text-lg font-bold tracking-[0.06em] text-[#f4f6fb]">
                {siteConfig.brandName}
              </p>
              <p className="mt-1 text-xs leading-[1.5] text-[#8ea5cb] max-w-[30ch]">
                {siteConfig.tagline}
              </p>
            </div>
          </div>

          {/* Navigation links */}
          <nav
            aria-label="Footer navigation"
            className="md:col-span-7 flex flex-wrap md:justify-end gap-x-6 gap-y-2.5 text-sm"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className="text-[#b6c4dc] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Contact & copyright bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#8ea5cb] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.brandName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {emailHref && (
              <a
                href={emailHref}
                className="inline-flex items-center gap-1.5 text-[#cbd5e1] hover:text-[#7dd3fc] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{siteConfig.email}</span>
              </a>
            )}
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#cbd5e1] hover:text-[#61c6ad] transition-colors"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{siteConfig.whatsappDisplay}</span>
              </a>
            )}
            {activeSocials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#cbd5e1] hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
