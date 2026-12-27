export type Theme = 'light' | 'dark';

// Mesma chave do script do index.html, que aplica a escolha antes de a página aparecer
const KEY = 'kaua:theme';
const BG: Record<Theme, string> = { light: '#f5f3f0', dark: '#050505' };
const systemDark = matchMedia('(prefers-color-scheme: dark)');

export const systemTheme = (): Theme => (systemDark.matches ? 'dark' : 'light');
export const currentTheme = (): Theme => (document.documentElement.dataset.theme as Theme | undefined) ?? systemTheme();

export function onSystemTheme(fn: () => void) {
  systemDark.addEventListener('change', fn);
  return () => systemDark.removeEventListener('change', fn);
}

export function paintBrowserBar() {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BG[currentTheme()]);
}

// Escolher o mesmo tema do sistema volta a acompanhar o sistema
export function chooseTheme(theme: Theme) {
  const follow = theme === systemTheme();
  if (follow) delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (follow) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch {
    // navegação privada: vale só até recarregar
  }
}
