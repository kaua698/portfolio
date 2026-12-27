import { Fragment, useRef, useState } from 'react';

import { profile } from '../data/profile';
import { projects, type Project } from '../data/projects';
import { gsap, MOTION, SplitText, STACKED, scrollToTarget, useGSAP } from '../lib/motion';
import { useReveal } from '../lib/useReveal';
import { CaseDialog } from './CaseDialog';
import { ProjectPreview } from './ProjectPreview';

const featured = projects.filter((p) => !p.secondary);
const others = projects.filter((p) => p.secondary);
const pad = (n: number) => String(n).padStart(2, '0');

// Cada destaque ocupa uma cena. Em telas altas o bastante, a cena seguinte sobe por cima da atual.
export function BuildLog() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>('.scene').forEach((scene) => {
          // O gatilho é a âncora: ela não gruda no topo, então a posição medida é a real
          const trigger = scene.previousElementSibling;
          const tl = gsap.timeline({ scrollTrigger: { trigger, start: 'top 70%', once: true } });
          SplitText.create(scene.querySelector('.scene__title'), {
            type: 'words,chars',
            mask: 'chars',
            onSplit: (self) => {
              tl.from(self.chars, { yPercent: 110, duration: 0.8, stagger: 0.025, ease: 'expo.out' }, 0);
            },
          });
          tl.from(scene.querySelectorAll('.scene__fade'), { y: 24, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.15).from(
            scene.querySelector('.scene__dev'),
            { y: 90, opacity: 0, duration: 1.1, ease: 'expo.out' },
            0.1,
          );
        });
      });
      // A cena coberta recua e escurece enquanto a próxima sobe
      mm.add(`${MOTION} and ${STACKED}`, () => {
        const scenes = gsap.utils.toArray<HTMLElement>('.scene');
        scenes.slice(0, -1).forEach((scene, i) => {
          gsap.to(scene.querySelector('.scene__in'), {
            scale: 0.92,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: {
              trigger: scenes[i + 1].previousElementSibling,
              start: () => `top ${64 + scene.offsetHeight}px`,
              end: 'top 64px',
              scrub: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="build" className="build" tabIndex={-1} aria-labelledby="build-title">
      <div className="section section--build container">
        <span className="section__rule" data-rule aria-hidden="true" />
        <div className="build__head">
          <div>
            <p className="section__label mono signal" data-scramble>
              04 / BUILD LOG
            </p>
            <h2 id="build-title" className="build__title display" data-lines>
              ARQUIVOS
            </h2>
          </div>
          <p className="mono muted" data-reveal>
            {pad(featured.length)} DESTAQUES · ABRA UM CASE PARA VER TODAS AS TELAS
          </p>
        </div>
      </div>

      <div className="scenes">
        {featured.map((p, i) => (
          <Fragment key={p.id}>
            <span id={`arquivo-${p.id}`} className="scene__anchor" />
            <article
              className={`scene scene--${p.kind}${i % 2 ? ' scene--alt' : ''}`}
              aria-labelledby={`titulo-${p.id}`}
              // No teclado, traz para a frente a cena que estiver coberta por outra
              onFocus={(e) => {
                if (e.target.matches(':focus-visible')) scrollToTarget(`#arquivo-${p.id}`);
              }}
            >
              <p className="scene__ghost display" aria-hidden="true">
                {p.name}
              </p>
              <div className="container scene__in">
                <nav className="rail mono" aria-label={`Destaques, a partir de ${p.name}`}>
                  {featured.map((q) => (
                    <a
                      key={q.id}
                      href={`#arquivo-${q.id}`}
                      aria-label={q.name}
                      aria-current={q.id === p.id ? 'true' : undefined}
                    >
                      {q.id}
                    </a>
                  ))}
                </nav>
                <div className="scene__info">
                  <p className="scene__meta mono scene__fade">
                    <span className="signal">FILE {p.id}</span>
                    <span className="muted">{p.role}</span>
                  </p>
                  <h3 id={`titulo-${p.id}`} className="scene__title display">
                    {p.name}
                  </h3>
                  <p className="scene__purpose scene__fade">{p.purpose}</p>
                  <p className="scene__fact scene__fade">
                    <span className="mono signal">{p.team ? 'MINHA PARTE' : 'RESULTADO'}</span>
                    {p.team ? p.how : p.result}
                  </p>
                  <p className="scene__stack mono muted scene__fade">{p.stack.join(' / ').toUpperCase()}</p>
                  <div className="project__links mono scene__fade">
                    <button type="button" className="case-btn" onClick={() => setOpen(p)} data-cursor="ABRIR">
                      ABRIR CASE →
                    </button>
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" data-cursor={l.label}>
                        {l.label} ↗
                      </a>
                    ))}
                    {p.restricted ? <span className="tag-restricted">CÓDIGO PRIVADO</span> : null}
                  </div>
                </div>
                <button
                  type="button"
                  className="devices scene__dev"
                  onClick={() => setOpen(p)}
                  data-cursor="ABRIR"
                  aria-label={`Abrir o case de ${p.name}`}
                >
                  <ProjectPreview project={p} />
                </button>
              </div>
            </article>
          </Fragment>
        ))}
      </div>

      <div className="others">
        <div className="container">
          <h3 className="mono signal others__title">OUTROS ARQUIVOS</h3>
          <ul>
            {others.map((p) => (
              <li key={p.id}>
                <button type="button" className="other" onClick={() => setOpen(p)} data-cursor="ABRIR">
                  <span className="mono signal">{p.id}</span>
                  <span className="other__name display">{p.name}</span>
                  <span className="other__text">{p.purpose}</span>
                  <span className="mono other__go">ABRIR CASE →</span>
                </button>
              </li>
            ))}
            <li>
              <a className="other" href={profile.github} target="_blank" rel="noreferrer" data-cursor="GITHUB">
                <span className="mono signal">→</span>
                <span className="other__name display">GITHUB</span>
                <span className="other__text">Todos os repositórios públicos.</span>
                <span className="mono other__go">ABRIR ↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <CaseDialog project={open} onOpen={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}
