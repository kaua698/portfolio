import { prefersReducedMotion } from './motion';

export type Theme = 'light' | 'dark';

// Mesma chave e cores de public/theme-init.js, que aplica a escolha antes de a página aparecer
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

// Troca o tema com uma passagem gradual da página inteira (duração no global.css).
// `render` atualiza o React no mesmo quadro, para o ícone entrar na passagem.
export function chooseTheme(theme: Theme, render: () => void) {
  const swap = () => {
    applyTheme(theme);
    render();
  };
  if (!document.startViewTransition || prefersReducedMotion()) swap();
  else document.startViewTransition(swap);
}

// Escolher o mesmo tema do sistema volta a acompanhar o sistema
function applyTheme(theme: Theme) {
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
