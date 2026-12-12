import Link from "next/link";
import { projectsFor } from "./localized-content";
import { routes, type Locale } from "./language";
import SwipeRow from "./swipe-row";

const phoneSize = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function Intention({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const projects = projectsFor(locale);
  const label = en ? "Selected projects" : "Proyectos seleccionados";
  return <section className="intention wrap" aria-labelledby="project-grid-title">
    <h2 id="project-grid-title" className="sr-only">{label}</h2>
    <SwipeRow as="ol" className="intention-mosaic" label={label} labels={projects.map(item => item.name)}>
      {projects.map((project, index) => {
        const role = index === 0 ? "feature" : index % 2 === 1 ? "balance" : "capture";
        const phone = phoneSize(project.slug);
        return <li key={project.slug} className={`intention-piece role-${role}`} data-tone={project.slug}>
          <div className="intention-stage">
            <span className="intention-num">0{index + 1}</span>
            <span className="intention-gem" aria-hidden="true" />
            <div className="intention-cluster">
              <div className="intention-laptop device-frame device-laptop">
                <img src={project.preview ?? project.cover} alt={`${project.name}: ${en ? "Desktop view" : "Vista de escritorio"}`} width={1280} height={800} />
              </div>
              <div className={`intention-phone device-frame seat-${project.slug}`}>
                <img src={project.compact} alt={`${project.name}: ${project.compactLabel}`} width={phone.width} height={phone.height} />
              </div>
            </div>
          </div>
          <div className="intention-copy">
            <p className="eyebrow">{project.kind}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <Link className="button dark intention-case" href={routes[locale].projects + project.slug + "/"}>{en ? "View case study" : "Ver el caso"} <span className="sr-only">{project.name}</span><span aria-hidden="true">↗</span></Link>
          </div>
        </li>;
      })}
    </SwipeRow>
  </section>;
}
