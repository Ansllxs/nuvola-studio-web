import Link from "next/link";
import { projects } from "./content";

type Project = (typeof projects)[number];

const phoneOf = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function CaseStudy({ project }: { project: Project }) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const phone = phoneOf(project.slug);

  return <>
    <section className={`case-hero case-overview ${project.slug}`}>
      <div className="wrap">
        <Link className="back" href="/proyectos/">← Volver al portafolio</Link>
        <p className="case-index">01 — Project overview</p>
        <h1>{project.name}</h1>
        <dl className="case-meta">
          <div><dt>Categoría</dt><dd>{project.category}</dd></div>
          <div><dt>Servicio</dt><dd>{project.service}</dd></div>
          <div><dt>Estado</dt><dd>{project.status}</dd></div>
        </dl>
        <p className="case-description">{project.description}</p>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-project">
      <div className="wrap case-split">
        <p className="case-index">02 — The project</p>
        <div>
          <h2 id="case-project">{project.walkTitle}<span>.</span></h2>
          <p>{project.detail}</p>
        </div>
      </div>
    </section>

    <section className="case-block case-experience" aria-labelledby="case-experience">
      <div className="wrap">
        <p className="case-index">03 — Digital experience</p>
        <h2 id="case-experience">Escritorio y celular<span>.</span></h2>
        <div className="device-pair">
          <div className="device-frame device-laptop">
            <img src={project.preview ?? project.cover} alt={`${project.name}: vista de escritorio`} width={1280} height={800} />
          </div>
          <div className={`device-frame device-phone seat-${project.slug}`}>
            <img src={project.compact} alt={`${project.name}: ${project.compactLabel}`} width={phone.width} height={phone.height} />
          </div>
        </div>
        <p className="case-caption">{project.compactLabel}</p>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-features">
      <div className="wrap">
        <p className="case-index">04 — Key features</p>
        <h2 id="case-features">Decisiones del recorrido<span>.</span></h2>
        <ol className="case-features">
          {project.gallery.map((item) => <li className="step" key={item.file}>
            <div className="step-copy">
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-gallery">
      <div className="wrap">
        <p className="case-index">05 — Project gallery</p>
        <h2 id="case-gallery">Capturas del proyecto<span>.</span></h2>
        <ul className={`case-gallery case-gallery-${project.slug}`}>
          {project.gallery.map((item) => <li key={item.file}>
            {"crop" in item && item.crop ? <div className="step-frame case-screen">
              <svg viewBox={item.crop} width={item.width} height={item.height} role="img" aria-label={`${item.label} de ${project.name}`}>
                <image href={`/media/${item.file}`} width="1080" height="1350" />
              </svg>
            </div> : <a className="step-frame" href={`/media/${item.file}`} aria-label={`Abrir imagen completa: ${item.label}`}>
              <img src={`/media/${item.file}`} alt={`${item.label} de ${project.name}`} width={item.width} height={item.height} />
            </a>}
            <p>{item.label}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section className="case-next" aria-labelledby="case-next">
      <div className="wrap">
        <p className="case-index" id="case-next">06 — Next project</p>
        <Link className="case-next-link" href={`/proyectos/${next.slug}/`}>{next.name} <span aria-hidden="true">→</span></Link>
        <Link className="back" href="/proyectos/">Volver al portafolio</Link>
      </div>
    </section>
  </>;
}
