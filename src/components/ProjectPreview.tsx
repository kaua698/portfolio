import type { Project } from '../data/projects';

// Telas do projeto em aparelhos. Web: navegador + celular. Mobile: três celulares em leque.
export function ProjectPreview({ project }: { project: Project }) {
  const [first, second, third] = project.shots;

  if (project.kind === 'web') {
    const phone = project.shots.find((s) => s.src.includes('mobile'));
    return (
      <>
        <span className="browser">
          <span className="browser__bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <img src={first.src} alt={first.alt} loading="lazy" decoding="async" />
        </span>
        {phone ? (
          <span className="phone phone--small">
            <img src={phone.src} alt="" loading="lazy" decoding="async" />
          </span>
        ) : null}
      </>
    );
  }

  return (
    <>
      <span className="phone phone--back">
        <img src={second.src} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="phone phone--third">
        <img src={third.src} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="phone phone--front">
        <img src={first.src} alt={first.alt} loading="lazy" decoding="async" />
      </span>
    </>
  );
}
