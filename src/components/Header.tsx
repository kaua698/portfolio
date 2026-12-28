import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { gsap, prefersReducedMotion, scrollToTarget, useGSAP } from '../lib/motion';
import { chooseTheme, currentTheme, onSystemTheme, paintBrowserBar } from '../lib/theme';

const NAV = [
  { href: '#perfil', label: '01 PERFIL' },
  { href: '#evolucao', label: '02 EVOLUÇÃO' },
  { href: '#stack', label: '03 STACK' },
  { href: '#build', label: '04 BUILD LOG' },
  { href: '#contato', label: '05 CONTATO' },
];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

// Cabeçalho fixo: marca, navegação, gravação "REC" com o tempo na página e barra de progresso da rolagem.
export function Header() {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(currentTheme);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => onSystemTheme(() => setTheme(currentTheme())), []);
  useEffect(paintBrowserBar, [theme]);

  // Tempo desde que a página abriu, no formato de câmera HH:MM:SS:FF.
  // Não gasta nada quando está escondido (celular) e anda de segundo em segundo com menos movimento.
  useEffect(() => {
    const t0 = performance.now();
    const calm = prefersReducedMotion();
    const tick = () => {
      if (!clock.current?.offsetParent) return;
      const ms = performance.now() - t0;
      const total = Math.floor(ms / 1000);
      const frames = calm ? 0 : Math.floor((ms % 1000) / (1000 / 24));
      clock.current.textContent = `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}:${pad(frames)}`;
    };
    const timer = setInterval(tick, calm ? 1000 : 1000 / 24);
    return () => clearInterval(timer);
  }, []);

  useGSAP(
    () => {
      gsap.to('.header__progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
    const target = document.querySelector<HTMLElement>(href);
    target?.focus({ preventScroll: true });
  };

  return (
    <header ref={root} className="header">
      <div className="header__bar container">
        <a href="#hero" className="header__brand" onClick={(e) => go(e, '#hero')}>
          KAUÃ <span className="muted">/ ARCHIVE</span>
        </a>
        <nav aria-label="Seções" className={`header__nav${open ? ' is-open' : ''}`} id="menu">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={(e) => go(e, item.href)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header__rec" aria-hidden="true">
          <span className="rec-dot" />
          REC <span ref={clock} className="header__clock">00:00:00:00</span>
        </div>
        <button
          type="button"
          className="header__theme"
          aria-label={nextTheme === 'light' ? 'Usar tema claro' : 'Usar tema escuro'}
          title={nextTheme === 'light' ? 'Usar tema claro' : 'Usar tema escuro'}
          onClick={() => chooseTheme(nextTheme, () => flushSync(() => setTheme(nextTheme)))}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {nextTheme === 'light' ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
              </>
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            )}
          </svg>
        </button>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'FECHAR' : 'MENU'}
        </button>
      </div>
      <span className="header__progress" aria-hidden="true" />
    </header>
  );
}
