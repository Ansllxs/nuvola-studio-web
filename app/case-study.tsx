import Link from "next/link";
import { projectsFor, type Project } from "./localized-content";
import { routes, type Locale } from "./language";
import SwipeRow from "./swipe-row";

const phoneOf = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function CaseStudy({ project, locale }: { project: Project; locale: Locale }) {
  const en = locale === "en";
  const base = routes[locale].projects;
  const projects = projectsFor(locale);
  const cover = project.slug === "coeli" ? project.gallery[0] : null;
  const gallery = cover ? project.gallery.slice(1) : project.gallery;
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const phone = phoneOf(project.slug);

  return <>
    <section className={`case-hero case-overview ${project.slug}`}>
      <div className="wrap">
        <Link className="back" href={base}>← {en ? "Back to projects" : "Volver al portafolio"}</Link>
        <p className="case-index">01 — {en ? "Project overview" : "Resumen"}</p>
        <h1>{project.name}</h1>
        <dl className="case-meta">
          <div><dt>{en ? "Category" : "Categoría"}</dt><dd>{project.category}</dd></div>
          <div><dt>{en ? "Service" : "Servicio"}</dt><dd>{project.service}</dd></div>
          <div><dt>{en ? "Status" : "Estado"}</dt><dd>{project.status}</dd></div>
        </dl>
        <p className="case-description">{project.description}</p>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-project">
      <div className="wrap case-split">
        <p className="case-index">02 — {en ? "The project" : "El proyecto"}</p>
        <div>
          <h2 id="case-project">{project.walkTitle}<span>.</span></h2>
          <p>{project.detail}</p>
        </div>
      </div>
    </section>

    <section className="case-block case-experience" aria-labelledby="case-experience">
      <div className="wrap">
        <p className="case-index">03 — {en ? "Digital experience" : "Experiencia digital"}</p>
        <h2 id="case-experience">{en ? "Desktop and mobile" : "Escritorio y celular"}<span>.</span></h2>
        <div className="device-pair">
          <div className="device-frame device-laptop">
            <img src={project.preview ?? project.cover} alt={`${project.name}: ${en ? "Desktop view" : "Vista de escritorio"}`} width={1280} height={800} />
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
        <p className="case-index">04 — {en ? "Key features" : "Funciones principales"}</p>
        <h2 id="case-features">{en ? "Design decisions" : "Decisiones del recorrido"}<span>.</span></h2>
        <SwipeRow as="ol" className="case-features" label={en ? "Design decisions" : "Decisiones del recorrido"} labels={project.gallery.map(item => item.label)}>
          {project.gallery.map((item) => <li className="step" key={item.file}>
            <div className="step-copy">
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </div>
          </li>)}
        </SwipeRow>
      </div>
    </section>

    <section className="case-block" aria-labelledby="case-gallery">
      <div className="wrap">
        <p className="case-index">05 — {en ? "Project gallery" : "Galería"}</p>
        <h2 id="case-gallery">{en ? "Project screenshots" : "Capturas del proyecto"}<span>.</span></h2>
        {cover && <figure className="case-gallery case-cover">
          <a className="step-frame" href={`/media/${cover.file}`} aria-label={(en ? "View full image, " : "Abrir imagen completa, ") + cover.label}>
            <img src={`/media/${cover.file}`} alt={project.name} width={cover.width} height={cover.height} />
          </a>
          <figcaption>{cover.label}</figcaption>
        </figure>}
        <SwipeRow as="ul" className={`case-gallery case-gallery-${project.slug}`}
          label={en ? "Project screenshots" : "Capturas del proyecto"} labels={gallery.map(item => item.label)}>
          {gallery.map((item) => <li key={item.file}>
            {"crop" in item && item.crop ? <div className="step-frame case-screen">
              <svg viewBox={item.crop} width={item.width} height={item.height} role="img" aria-label={`${project.name} · ${item.label}`}>
                <image href={`/media/${item.file}`} width="1080" height="1350" />
              </svg>
            </div> : <a className="step-frame" href={`/media/${item.file}`} aria-label={(en ? "View full image, " : "Abrir imagen completa, ") + item.label}>
              <img src={`/media/${item.file}`} alt={`${project.name} · ${item.label}`} width={item.width} height={item.height} />
            </a>}
            <p>{item.label}</p>
          </li>)}
        </SwipeRow>
      </div>
    </section>

    <section className="case-next" aria-labelledby="case-next">
      <div className="wrap">
        <p className="case-index" id="case-next">06 — {en ? "Next project" : "Siguiente proyecto"}</p>
        <Link className="case-next-link" href={base + next.slug + "/"}>{next.name} <span aria-hidden="true">→</span></Link>
        <Link className="back" href={base}>{en ? "Back to projects" : "Volver al portafolio"}</Link>
      </div>
    </section>
  </>;
}
