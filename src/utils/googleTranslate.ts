export type Lang = 'pt' | 'en';

const LANG_STORAGE_KEY = 'recy_lp_lang';
const GT_SCRIPT_ID = 'recy-google-translate-script';

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          containerId: string
        ) => unknown;
      };
    };
    googleTranslateElementInit?: () => void;
    __recyReactGtPatched?: boolean;
  }
}

/**
 * Prevents React NotFoundError crashes when Google Translate wraps text nodes
 * in <font> elements inside interactive React subtrees (tabs, filters, lists).
 */
export function installGoogleTranslateReactPatch(): void {
  if (typeof window === 'undefined' || typeof Node === 'undefined') return;
  if (window.__recyReactGtPatched) return;
  window.__recyReactGtPatched = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

function getCookieDomainCandidates(): string[] {
  if (typeof window === 'undefined') return [''];
  const host = window.location.hostname;
  const candidates = ['', host];
  const parts = host.split('.');
  if (parts.length >= 2 && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    candidates.push(`.${parts.slice(-2).join('.')}`);
    if (parts.length > 2) {
      candidates.push(`.${host}`);
    }
  }
  return Array.from(new Set(candidates));
}

export function setGoogleTranslateCookie(targetLang: Lang): void {
  if (typeof document === 'undefined') return;
  const domains = getCookieDomainCandidates();
  if (targetLang === 'pt') {
    for (const domain of domains) {
      const domainPart = domain ? `; domain=${domain}` : '';
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    }
    return;
  }

  const value = `/pt/${targetLang}`;
  for (const domain of domains) {
    const domainPart = domain ? `; domain=${domain}` : '';
    document.cookie = `googtrans=${value}; path=/${domainPart}`;
  }
}

export function getActiveGoogleTranslateLang(): Lang {
  if (typeof window === 'undefined') return 'pt';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en' || urlLang === 'pt') return urlLang;

    if (document.cookie.includes('googtrans=/pt/en')) return 'en';

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en') return 'en';
  } catch {
    // Default to Brazilian Portuguese
  }
  return 'pt';
}

export function savePreferredLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

let scriptPromise: Promise<void> | null = null;

export function ensureGoogleTranslateLoaded(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (document.querySelector<HTMLSelectElement>('select.goog-te-combo')) {
    return Promise.resolve();
  }
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve) => {
    const waitForCombo = (attempts = 0) => {
      if (document.querySelector<HTMLSelectElement>('select.goog-te-combo')) {
        resolve();
        return;
      }
      if (attempts >= 80) {
        resolve();
        return;
      }
      window.setTimeout(() => waitForCombo(attempts + 1), 100);
    };

    window.googleTranslateElementInit = () => {
      try {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'pt',
              includedLanguages: 'en,pt',
              autoDisplay: false
            },
            'google_translate_element'
          );
        }
      } catch {
        // Ignore duplicate init errors
      }
      waitForCombo();
    };

    if (document.getElementById(GT_SCRIPT_ID)) {
      waitForCombo();
      return;
    }

    const script = document.createElement('script');
    script.id = GT_SCRIPT_ID;
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export async function switchPageLanguage(targetLang: Lang): Promise<void> {
  savePreferredLang(targetLang);

  // Keep URL clean if ?lang=... was present
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  } catch {
    // Ignore history errors
  }

  if (targetLang === 'pt') {
    setGoogleTranslateCookie('pt');
    const isTranslated =
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl') ||
      Boolean(document.querySelector('font[style*="vertical-align"]'));

    if (isTranslated) {
      // Clean reload restores 100% original untouched Portuguese without leftover <font> wrappers
      window.location.reload();
    }
    return;
  }

  setGoogleTranslateCookie('en');
  await ensureGoogleTranslateLoaded();

  const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (combo) {
    combo.value = 'en';
    combo.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  // Fallback if combo widget wasn't mounted yet: reload with googtrans=/pt/en cookie set
  window.location.reload();
}
