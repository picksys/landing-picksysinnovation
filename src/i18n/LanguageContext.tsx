import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { site, type Content, type Lang } from './content';
import { detectVariant, getContent, type Variant } from './variants';

type Ctx = { lang: Lang; variant: Variant; t: Content; setLang: (l: Lang) => void };
const LanguageContext = createContext<Ctx | null>(null);
const KEY = 'picksys-lang';

/** Which landing this is. Decided by the URL path, so it never changes during a visit. */
const variant = detectVariant(window.location.pathname);

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'es' || q === 'en') return q;
    const saved = localStorage.getItem(KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en'; // English by default
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
      const url = new URL(window.location.href);
      if (l === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', l);
      window.history.replaceState(null, '', url);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useMemo(() => getContent(variant, lang), [lang]);

  useEffect(() => {
    // Alternate landings are for comparison: keep them out of search results and point at the main page.
    if (variant === 'restaurants') return;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${site.domain}/`);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  const value = useMemo(() => ({ lang, variant, t, setLang }), [lang, t, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
