import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

/**
 * The theme lives on <html data-theme>. An inline script in index.html sets it
 * before first paint (so there is no flash of the wrong theme); this module
 * keeps it in sync afterwards.
 *
 * Until the visitor picks a theme we follow their OS setting, live. Once they
 * pick one it is saved and wins over the OS setting.
 */
const STORAGE_KEY = 'theme';
const BROWSER_CHROME = { light: '#ffffff', dark: '#0a0a0a' } as const;

const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null; // storage blocked (e.g. some private modes)
  }
}

function systemTheme(): Theme {
  return darkQuery.matches ? 'dark' : 'light';
}

function current(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function apply(theme: Theme) {
  if (theme === current()) return;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_CHROME[theme]);
  listeners.forEach((notify) => notify());
}

// OS setting changed: follow it unless the visitor has chosen.
darkQuery.addEventListener('change', () => {
  if (!savedTheme()) apply(systemTheme());
});
// Choice made in another tab.
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) apply(savedTheme() ?? systemTheme());
});

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* still switch for this visit */
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion) {
    apply(theme);
    return;
  }
  // One cross-fade of the whole page instead of every element easing its colours separately.
  document.documentElement.classList.add('theme-switching');
  const transition = document.startViewTransition(() => apply(theme));
  void transition.finished.finally(() => document.documentElement.classList.remove('theme-switching'));
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, current, () => 'light');
}
