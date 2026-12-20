/**
 * Central site & contact configuration for AP Creative.
 *
 * Official email & WhatsApp are pre-filled as requested.
 * Leave any social media URL empty ("") until ready:
 * - In production builds, empty social links are hidden automatically.
 * - As soon as you fill a social URL, its icon appears in the Contact & Footer sections.
 */

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  logoFull: string;
  logoMonogram: string;
  logoOriginal: string;
  email: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  /** Optional real form endpoint (e.g. Formspree or Cloudflare Worker URL). Leave empty to send via WhatsApp/Email/Copy. */
  formEndpoint: string;
  formDestinationLabel: string;
  socials: SocialLink[];
}

export const siteConfig: SiteConfig = {
  brandName: 'AP CREATIVE',
  tagline: 'Transforming business ideas into distinctive digital experiences.',
  logoFull: '/brand/ap-logo-full.png',
  logoMonogram: '/brand/ap-monogram.png',
  logoOriginal: '/brand/ap-creative-original.jpg',
  email: 'apcreative1503@gmail.com',
  whatsappNumber: '62895402332564',
  whatsappDisplay: '0895-4023-3256-4',
  whatsappMessage: 'Halo AP Creative, saya ingin konsultasi website.',
  formEndpoint: '',
  formDestinationLabel: '',
  socials: [
    { label: 'Instagram', handle: '', url: '' },
    { label: 'LinkedIn', handle: '', url: '' },
    { label: 'GitHub', handle: '', url: '' },
    { label: 'TikTok', handle: '', url: '' },
  ],
};

export function getWhatsAppHref(config: SiteConfig, customText?: string): string | null {
  const digits = config.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customText ?? config.whatsappMessage ?? '');
  return `https://wa.me/${digits}${text ? `?text=${text}` : ''}`;
}

export function getEmailHref(config: SiteConfig, subject?: string, body?: string): string | null {
  if (!config.email.trim()) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const qs = params.toString();
  return `mailto:${config.email.trim()}${qs ? `?${qs}` : ''}`;
}
