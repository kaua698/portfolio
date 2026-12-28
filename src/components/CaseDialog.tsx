import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { projects, type Project } from '../data/projects';
import { gsap, lockScroll, prefersReducedMotion, SCRAMBLE_CHARS } from '../lib/motion';
import { ProjectPreview } from './ProjectPreview';

type Props = { project: Project | null; onOpen: (p: Project) => void; onClose: () => void };

const isPhone = (p: Project, src: string) => p.kind === 'mobile' || src.includes('mobile');

// Case do projeto em tela cheia. Abre como "acesso a arquivo": cortina vermelha,
// cabeçalho que decodifica e as telas entrando uma depois da outra.
// Usa <dialog> nativo: foco preso dentro, Esc fecha e o foco volta para o botão de origem.
export function CaseDialog({ project, onOpen, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<Project | null>(null);
  const closing = useRef(false);

  useEffect(() => {
    const el = dialog.current;
    if (!el || !project) return;
    closing.current = false;
    if (!el.open) el.showModal();
    lockScroll(true);
    if (prefersReducedMotion()) {
      setShown(project);
      return;
    }
    // A cortina cobre a tela primeiro; o conteúdo só entra (ou troca) atrás dela
    const cover = gsap.fromTo(
      el.querySelector('.case__wipe'),
      { scaleY: 0, transformOrigin: 'bottom' },
      { scaleY: 1, duration: 0.45, ease: 'expo.in', onComplete: () => setShown(project) },
    );
    return () => {
      cover.kill();
    };
  }, [project]);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el || !shown || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .fromTo('.case__wipe', { scaleY: 1, transformOrigin: 'top' }, { scaleY: 0, duration: 0.55, ease: 'expo.out' })
        .set('.case__status', { textContent: `ABRINDO FILE ${shown.id}…` }, '-=0.5')
        .to(
          '.case__status',
          {
            scrambleText: { text: `FILE ${shown.id} · ACESSO LIBERADO`, chars: SCRAMBLE_CHARS, speed: 0.6 },
            duration: 0.9,
          },
          '-=0.2',
        )
        .from('.case__title', { yPercent: 100, opacity: 0, duration: 0.7 }, '-=0.6')
        .from('.case__fade', { y: 24, opacity: 0, duration: 0.6, stagger: 0.06 }, '-=0.45')
        .from('.case__dev', { y: 60, opacity: 0, duration: 0.8, ease: 'expo.out' }, '-=0.5');
    }, el);
    return () => ctx.revert();
  }, [shown]);

  const finish = () => {
    dialog.current?.close();
    lockScroll(false);
    setShown(null);
    onClose();
  };

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (prefersReducedMotion() || !dialog.current) return finish();
    const wipe = dialog.current.querySelector('.case__wipe');
    // Esc com a cortina ainda subindo: nada para esconder atrás dela
    gsap.killTweensOf(wipe);
    if (!shown) return finish();
    gsap
      .timeline({ onComplete: finish })
      .fromTo(wipe, { scaleY: 0, transformOrigin: 'top' }, { scaleY: 1, duration: 0.4, ease: 'expo.in' })
      .set(dialog.current.querySelector('.case__panel'), { visibility: 'hidden' })
      // e sai pelo outro lado, em vez de sumir de uma vez
      .fromTo(wipe, { transformOrigin: 'bottom' }, { scaleY: 0, duration: 0.4, ease: 'expo.out', immediateRender: false });
  };

  const next = shown ? projects[(projects.indexOf(shown) + 1) % projects.length] : null;
  const chapters = shown
    ? ([
        ['PROBLEMA', shown.why],
        ['SOLUÇÃO', shown.what],
        [shown.team ? 'MINHA PARTE' : 'DECISÃO TÉCNICA', shown.how],
        ['RESULTADO', shown.result],
      ] as const)
    : [];
  // No topo já aparecem a primeira tela web e a versão celular; aqui entram as que faltam
  const gallery = shown ? (shown.kind === 'mobile' ? shown.shots : shown.shots.slice(1).filter((s) => !isPhone(shown, s.src))) : [];

  return (
    <dialog
      ref={dialog}
      className="case"
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <span className="case__wipe" aria-hidden="true" />
      {shown ? (
        <div key={shown.id} className="case__panel" data-lenis-prevent>
          <div className="case__top container">
            <p className="case__status mono signal">FILE {shown.id} · ACESSO LIBERADO</p>
            <button type="button" className="case__close mono" onClick={close} data-cursor="FECHAR" autoFocus>
              FECHAR ✕
            </button>
          </div>
          <div className="case__hero">
            <div className="container">
              <div className="case__mask">
                <h2
                  id="case-title"
                  className="case__title display"
                  style={{ '--chars': shown.name.length } as React.CSSProperties}
                >
                  {shown.name}
                </h2>
              </div>
              <div className="case__lead case__fade">
                <p className="case__purpose">{shown.purpose}</p>
                <div className="case__actions">
                  {shown.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className={`btn ${i ? 'btn--ghost' : 'btn--signal'}`}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor={l.label}
                    >
                      {l.label === 'SITE' ? 'ABRIR O SITE' : 'VER CÓDIGO'} ↗
                    </a>
                  ))}
                  {shown.restricted ? <span className="tag-restricted mono">CÓDIGO PRIVADO · TELAS SOB PEDIDO</span> : null}
                </div>
              </div>
              <div className={`devices case__dev case__dev--${shown.kind}`}>
                <ProjectPreview project={shown} />
              </div>
            </div>
          </div>
          <div className="container case__body">
            {chapters.map(([label, text], i) => (
              <Fragment key={label}>
                <section className="chapter">
                  <span className="chapter__n display" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="mono signal">{label}</h3>
                    <p>{text}</p>
                  </div>
                </section>
                {i === 1 ? (
                  <ul className={`case__gallery case__gallery--${shown.kind}`} aria-label={`Telas de ${shown.name}`}>
                    {gallery.map((s) => (
                      <li key={s.src} className="case__shot">
                        <img src={s.src} alt="" loading="lazy" decoding="async" />
                        <span className="mono muted">{s.alt}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Fragment>
            ))}
            <p className="case__meta mono muted">
              {shown.role} · {shown.stack.join(' / ').toUpperCase()}
            </p>
          </div>
          {next ? (
            <button type="button" className="case__next container" onClick={() => onOpen(next)} data-cursor="ABRIR">
              <span className="mono signal">PRÓXIMO ARQUIVO · {next.id}</span>
              <span className="display">{next.name} →</span>
            </button>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
