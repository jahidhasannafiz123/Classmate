import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'dark' ? '#080D1A' : '#F1F6FB');
    try { localStorage.setItem('cm-theme', theme); } catch { /* storage blocked: theme lasts this visit */ }
  }, [theme]);
  return [theme, setTheme] as const;
}
