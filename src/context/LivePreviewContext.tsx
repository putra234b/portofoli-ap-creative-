import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

const MAX_ACTIVE_IFRAMES = 2;

interface LivePreviewContextValue {
  activeSlugs: string[];
  requestPreview: (slug: string) => void;
  releasePreview: (slug: string) => void;
  isPreviewActive: (slug: string) => boolean;
}

const LivePreviewContext = createContext<LivePreviewContextValue | null>(null);

export function LivePreviewProvider({ children }: { children: ReactNode }) {
  const [activeSlugs, setActiveSlugs] = useState<string[]>([]);

  const requestPreview = useCallback((slug: string) => {
    setActiveSlugs((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      if (next.length > MAX_ACTIVE_IFRAMES) {
        return next.slice(next.length - MAX_ACTIVE_IFRAMES);
      }
      return next;
    });
  }, []);

  const releasePreview = useCallback((slug: string) => {
    setActiveSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : prev));
  }, []);

  const isPreviewActive = useCallback((slug: string) => activeSlugs.includes(slug), [activeSlugs]);

  const value = useMemo(
    () => ({ activeSlugs, requestPreview, releasePreview, isPreviewActive }),
    [activeSlugs, requestPreview, releasePreview, isPreviewActive]
  );

  return <LivePreviewContext.Provider value={value}>{children}</LivePreviewContext.Provider>;
}

export function useLivePreview() {
  const ctx = useContext(LivePreviewContext);
  if (!ctx) {
    throw new Error('useLivePreview must be used within LivePreviewProvider');
  }
  return ctx;
}
