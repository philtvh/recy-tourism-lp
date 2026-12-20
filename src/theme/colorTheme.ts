import { useCallback, useEffect, useState } from 'react';

export type RecyColorTheme = 'day' | 'night';

export const RECY_LP_THEME_STORAGE_KEY = 'recy_lp_theme';

export function getStoredTheme(): RecyColorTheme {
  if (typeof window === 'undefined') return 'day';
  try {
    const saved = window.localStorage.getItem(RECY_LP_THEME_STORAGE_KEY);
    return saved === 'night' ? 'night' : 'day';
  } catch {
    return 'day';
  }
}

export function applyDocumentTheme(theme: RecyColorTheme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-recy-theme', theme);
  document.documentElement.style.colorScheme = theme === 'day' ? 'light' : 'dark';
  try {
    window.localStorage.setItem(RECY_LP_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota errors
  }
}

export function useRecyTheme() {
  const [theme, setThemeState] = useState<RecyColorTheme>(() => getStoredTheme());

  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'day' ? 'night' : 'day'));
  }, []);

  return {
    theme,
    isDayMode: theme === 'day',
    setTheme: setThemeState,
    toggleTheme
  };
}

/**
 * Exact Recy Network App palette tokens (from recy-mainnet-app/src/theme/colorTheme.ts)
 */
export const RECY_PALETTE = {
  emerald: '#01a75b',
  emeraldDeep: '#047843',
  leafGreen: '#00962F',
  navyDeep: '#011536',
  navyBrand: '#002a69',
  navyInk: '#0b1b33',
  dayBg: '#f4f7f6',
  solarHighlight: '#fcff52'
} as const;
