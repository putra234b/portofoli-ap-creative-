import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Eye, Image as ImageIcon, Loader2, RefreshCw } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useLivePreview } from '../context/LivePreviewContext';

interface BrowserPreviewProps {
  project: ProjectItem;
  theme?: 'light' | 'dark';
  aspectClass?: string;
  priority?: boolean;
}

const IFRAME_TIMEOUT_MS = 10000;

export function BrowserPreview({
  project,
  theme = 'light',
  aspectClass = 'aspect-[16/10]',
  priority = false,
}: BrowserPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPreviewActive, requestPreview, releasePreview } = useLivePreview();
  const isActive = isPreviewActive(project.slug);

  const [inView, setInView] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Release iframe automatically if scrolled far away from viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting && isActive) {
          releasePreview(project.slug);
          setIframeLoaded(false);
        }
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0.01 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [isActive, project.slug, releasePreview]);

  // Timeout fallback if live iframe fails to load within 10s
  useEffect(() => {
    if (!isActive || iframeLoaded) return;
    const timer = window.setTimeout(() => {
      if (!iframeLoaded) {
        setIframeError('Live preview timed out. Showing verified screenshot instead.');
        releasePreview(project.slug);
      }
    }, IFRAME_TIMEOUT_MS);

    return () => window.clearTimeout(timer);
  }, [isActive, iframeLoaded, project.slug, releasePreview]);

  const handleToggleLive = () => {
    if (isActive) {
      releasePreview(project.slug);
      setIframeLoaded(false);
      return;
    }
    setIframeError(null);
    setIframeLoaded(false);
    requestPreview(project.slug);
  };

  const isDark = theme === 'dark';
  const frameBorder = isDark ? 'border-white/15 bg-[#081226]' : 'border-[#091326]/12 bg-white';
  const chromeBg = isDark ? 'border-white/10 bg-[#0c1933]' : 'border-[#091326]/10 bg-[#eef2f8]';
  const urlBg = isDark ? 'bg-[#050c1b] text-[#b3c1d9]' : 'bg-white text-[#46546e]';
  const controlText = isDark
    ? 'text-[#dce9ff] hover:bg-white/10 border-white/15'
    : 'text-[#091326] hover:bg-[#091326]/6 border-[#091326]/15';

  const hasScreenshot = Boolean(project.screenshotDesktop1440 && !imgFailed);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden rounded-[14px] border shadow-[0_18px_50px_rgba(4,9,20,0.16)] ${frameBorder}`}
    >
      {/* Clean browser bar */}
      <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2.5 sm:px-4 ${chromeBg}`}>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/20' : 'bg-[#091326]/15'}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/15' : 'bg-[#091326]/10'}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${isDark ? 'bg-white/15' : 'bg-[#091326]/10'}`} />
          </div>

          <div
            className={`min-w-0 flex-1 truncate rounded-[6px] px-2.5 py-1 font-mono-tabular text-[11px] sm:text-xs ${urlBg}`}
            title={project.url}
          >
            {project.displayUrl}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {project.iframeAllowed && (
            <button
              type="button"
              onClick={handleToggleLive}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-[6px] border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#2563eb] bg-[#2563eb] text-white hover:bg-[#1d4ed8]'
                  : controlText
              }`}
              aria-pressed={isActive}
            >
              {isActive ? (
                <>
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Show screenshot</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Load live preview</span>
                  <span className="sm:hidden">Live</span>
                </>
              )}
            </button>
          )}

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} in a new tab`}
            className={`inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-[6px] border px-2 text-[11px] font-medium transition-colors ${controlText}`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden ${aspectClass} ${isDark ? 'bg-[#050c1b]' : 'bg-[#e7ecf4]'}`}>
        {/* Always render verified real screenshot underneath as instant visual & fallback */}
        {hasScreenshot ? (
          <img
            src={project.screenshotDesktop1440!}
            srcSet={`${project.screenshotDesktop800} 800w, ${project.screenshotDesktop1440} 1440w`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 860px"
            width={1440}
            height={900}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            alt={`Desktop screenshot of ${project.name}`}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02] ${
              isActive && iframeLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <span className={`font-display text-lg font-semibold ${isDark ? 'text-white' : 'text-[#091326]'}`}>
              {project.name}
            </span>
            <span className={`text-xs ${isDark ? 'text-[#9fb2d1]' : 'text-[#52607a]'}`}>
              Preview coming soon
            </span>
          </div>
        )}

        {/* Lazy live iframe overlay when user activates preview and element is in viewport */}
        {isActive && inView && project.iframeAllowed && (
          <div className="absolute inset-0">
            {!iframeLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#040914]/70 backdrop-blur-[2px] text-white">
                <Loader2 className="h-5 w-5 animate-spin text-[#7dd3fc]" />
                <p className="text-xs font-medium">Loading live website…</p>
              </div>
            )}
            <iframe
              src={project.url}
              title={`Live preview of ${project.name}`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              onLoad={() => setIframeLoaded(true)}
              onError={() => {
                setIframeError('Live preview could not be embedded. Showing screenshot instead.');
                releasePreview(project.slug);
              }}
              className={`h-full w-full border-0 bg-white transition-opacity duration-300 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>
        )}

        {/* Error fallback notice */}
        {iframeError && (
          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-3 rounded-md bg-[#040914]/92 px-3.5 py-2.5 text-xs text-[#f4f6fb] border border-white/15">
            <span>{iframeError}</span>
            <button
              type="button"
              onClick={handleToggleLive}
              className="inline-flex items-center gap-1 font-medium text-[#7dd3fc] hover:underline shrink-0 cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface MobileFrameProps {
  project: ProjectItem;
  theme?: 'light' | 'dark';
  className?: string;
}

export function MobileFrame({ project, theme = 'light', className = '' }: MobileFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDark = theme === 'dark';
  const hasImg = Boolean(project.screenshotMobile390 && !imgFailed);

  return (
    <div
      className={`overflow-hidden rounded-[26px] border-[6px] shadow-[0_24px_56px_rgba(4,9,20,0.3)] ${
        isDark ? 'border-[#16274a] bg-[#061024]' : 'border-[#0c162c] bg-[#0c162c]'
      } ${className}`}
    >
      {/* Subtle speaker notch */}
      <div className="flex justify-center py-1.5 bg-[#0a1428]" aria-hidden="true">
        <span className="h-1 w-10 rounded-full bg-white/20" />
      </div>
      <div className="aspect-[390/844] w-full overflow-hidden bg-[#0a152a]">
        {hasImg ? (
          <img
            src={project.screenshotMobile390!}
            srcSet={`${project.screenshotMobile390} 390w, ${project.screenshotMobile640} 640w`}
            sizes="(max-width: 768px) 220px, 260px"
            width={390}
            height={844}
            loading="lazy"
            decoding="async"
            alt={`Mobile screenshot of ${project.name}`}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-white">
            <span className="font-display text-sm font-semibold">{project.name}</span>
            <span className="mt-1 text-[11px] text-[#9fb2d1]">Preview coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
}
