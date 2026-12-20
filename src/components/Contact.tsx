import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Loader2, Mail, MessageSquare } from 'lucide-react';
import { getEmailHref, getWhatsAppHref, siteConfig } from '../config/site';

interface FormErrors {
  name?: string;
  contact?: string;
  project?: string;
}

export function Contact() {
  const emailHref = getEmailHref(siteConfig);
  const whatsappHref = getWhatsAppHref(siteConfig);
  const activeSocials = siteConfig.socials.filter((s) => s.url.trim().length > 0);
  const hasRealEndpoint = siteConfig.formEndpoint.trim().length > 0;
  const isDev = import.meta.env.DEV;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState('Custom Website');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitNotice, setSubmitNotice] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!contact.trim()) next.contact = 'Please provide an email address or WhatsApp number.';
    if (!message.trim() || message.trim().length < 10) {
      next.project = 'Please describe your project briefly (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildBriefText = () =>
    [
      `Halo AP Creative, saya ingin konsultasi website.`,
      `Nama: ${name.trim()}`,
      `Kontak: ${contact.trim()}`,
      `Jenis website: ${projectType}`,
      `Ringkasan: ${message.trim()}`,
    ].join('\n');

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setSubmitNotice('Project brief copied. You can also click WhatsApp or Email to send it directly.');
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setSubmitNotice('Could not copy automatically. Please select the brief text or use WhatsApp / Email directly.');
    }
  };

  const handleSendWhatsAppDraft = () => {
    if (!validate()) return;
    const href = getWhatsAppHref(siteConfig, buildBriefText());
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitNotice('');
    if (!validate()) return;

    if (!hasRealEndpoint) {
      handleSendWhatsAppDraft();
      return;
    }

    setSubmitState('loading');
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          projectType,
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitState('success');
      setSubmitNotice('Your inquiry has been sent. Thank you for reaching out to AP Creative.');
      setName('');
      setContact('');
      setMessage('');
    } catch {
      setSubmitState('error');
      setSubmitNotice('Form delivery failed. Please send your inquiry via WhatsApp or Email.');
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-16 bg-[#040914]/82 py-24 sm:py-32 lg:py-36 text-[#f4f6fb] border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Official logo + headline + live Email & WhatsApp */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="brand-logo-plate mb-8 inline-flex rounded-[12px] px-4 py-2.5">
                <img
                  src={siteConfig.logoFull}
                  alt="AP Creative official logo"
                  width={132}
                  height={88}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </div>

              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#61c6ad]">
                Contact
              </p>
              <h2 className="mt-4 font-display font-bold tracking-[-0.032em] leading-[1.0] text-[#f4f6fb] text-[clamp(2.35rem,5vw,4.5rem)]">
                LET&apos;S BUILD SOMETHING MEANINGFUL.
              </h2>
              <p className="mt-6 max-w-[48ch] text-[15px] sm:text-[17px] leading-[1.65] text-[#c4d0e5]">
                Have a business idea or need a stronger digital presence? Let&apos;s turn your vision into a website built around your goals.
              </p>
            </div>

            <div className="mt-10 border-t border-white/12 pt-4">
              {emailHref && (
                <a
                  href={emailHref}
                  className="group flex min-h-[68px] items-center justify-between border-b border-white/12 py-4 text-left"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/[0.04] text-[#7dd3fc]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.06em] text-[#9fb2d1]">
                        Email
                      </span>
                      <span className="block truncate text-base sm:text-lg font-medium text-white group-hover:text-[#7dd3fc] transition-colors">
                        {siteConfig.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9fb2d1] group-hover:text-white" />
                </a>
              )}

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[68px] items-center justify-between border-b border-white/12 py-4 text-left"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#61c6ad]/35 bg-[#61c6ad]/10 text-[#61c6ad]">
                      <MessageSquare className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.06em] text-[#9fb2d1]">
                        WhatsApp
                      </span>
                      <span className="block font-mono-tabular text-base sm:text-lg font-medium text-white group-hover:text-[#61c6ad] transition-colors">
                        {siteConfig.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9fb2d1] group-hover:text-[#61c6ad]" />
                </a>
              )}

              {/* Social links appear automatically when URLs are added in src/config/site.ts */}
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-6 pt-6">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link-underline text-sm font-medium text-[#dce9ff] hover:text-[#61c6ad]"
                    >
                      {s.label}
                      {s.handle ? ` (${s.handle})` : ''}
                    </a>
                  ))}
                </div>
              )}

              {activeSocials.length === 0 && isDev && (
                <p className="mt-5 text-[11px] leading-[1.6] text-[#8ea5cb]">
                  Social media placeholders are ready in <code className="font-mono text-[#61c6ad]">src/config/site.ts</code> (hidden automatically in production until URLs are filled).
                </p>
              )}
            </div>
          </div>

          {/* Right: Validated brief builder wired to real WhatsApp / Email / optional endpoint */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[14px] border border-white/15 bg-[#08132a]/90 backdrop-blur-md p-6 sm:p-9 space-y-5 shadow-[0_24px_60px_rgba(2,6,18,0.45)]"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Start a project brief
                </h3>
                <p className="mt-1.5 text-xs leading-[1.6] text-[#9fb2d1]">
                  {hasRealEndpoint
                    ? `Submissions are delivered directly to ${siteConfig.formDestinationLabel || 'our configured endpoint'}.`
                    : 'No backend server is attached yet. Submitting opens your pre-filled inquiry directly in WhatsApp, or you can copy it / open an email draft.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="brief-name" className="block text-xs font-medium text-[#cbd5e1]">
                    Your name
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 w-full min-h-[46px] rounded-md border border-white/15 bg-[#040914] px-3.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#61c6ad] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-[#fca5a5]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="brief-contact" className="block text-xs font-medium text-[#cbd5e1]">
                    Email or WhatsApp
                  </label>
                  <input
                    id="brief-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="How we should reply"
                    className="mt-2 w-full min-h-[46px] rounded-md border border-white/15 bg-[#040914] px-3.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#61c6ad] focus:outline-none"
                  />
                  {errors.contact && (
                    <p className="mt-1.5 text-xs text-[#fca5a5]">{errors.contact}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="brief-type" className="block text-xs font-medium text-[#cbd5e1]">
                  Website type
                </label>
                <div className="relative mt-2">
                  <select
                    id="brief-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full min-h-[46px] appearance-none rounded-md border border-white/15 bg-[#040914] pl-3.5 pr-10 text-sm text-white focus:border-[#61c6ad] focus:outline-none cursor-pointer"
                  >
                    <option value="Custom Website">Custom Website</option>
                    <option value="Business Website">Business Website Development</option>
                    <option value="Restaurant & Cafe Website">Restaurant &amp; Cafe Website</option>
                    <option value="Landing Page">Landing Page</option>
                    <option value="Website UI/UX Design">Website UI/UX Design</option>
                    <option value="Digital Business Solution">Digital Business Solution</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9fb2d1]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="brief-message" className="block text-xs font-medium text-[#cbd5e1]">
                  Project goals
                </label>
                <textarea
                  id="brief-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your business concept, desired sections, or key goals..."
                  className="mt-2 w-full rounded-md border border-white/15 bg-[#040914] px-3.5 py-3 text-sm text-white placeholder:text-[#64748b] focus:border-[#61c6ad] focus:outline-none"
                />
                {errors.project && (
                  <p className="mt-1.5 text-xs text-[#fca5a5]">{errors.project}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'loading'}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60 cursor-pointer"
                >
                  {submitState === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending…</span>
                    </>
                  ) : hasRealEndpoint ? (
                    <>
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#f4f6fb] transition-colors hover:border-[#61c6ad] hover:bg-white/[0.08] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#61c6ad]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy brief</span>
                    </>
                  )}
                </button>
              </div>

              {submitNotice && (
                <p
                  role="status"
                  className={`text-xs leading-[1.6] ${
                    submitState === 'error' ? 'text-[#fca5a5]' : 'text-[#b6e2c6]'
                  }`}
                >
                  {submitNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
