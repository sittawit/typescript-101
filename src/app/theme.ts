export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'ts101-theme';

/** Read saved theme preference from localStorage, defaulting to light mode. */
export function getStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** Apply theme mode to the document root and update theme-color meta tag. */
export function applyTheme(mode: ThemeMode): void {
  const root = document.documentElement;
  if (mode === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }

  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.content = mode === 'dark' ? '#0b1120' : '#101827';
  }
}

/** Persist and apply a new theme mode. */
export function setTheme(mode: ThemeMode): void {
  applyTheme(mode);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage failures in restricted browser contexts.
  }
}
