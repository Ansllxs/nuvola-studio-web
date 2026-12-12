import Link from "next/link";
import { projects } from "./content";

const phoneSize = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function Intention() {
  return <section className="intention" aria-labelledby="project-grid-title">
    <h2 id="project-grid-title" className="sr-only">Proyectos seleccionados</h2>
    <ol className="intention-mosaic wrap">
      {projects.map((project, index) => {
        const role = index === 0 ? "feature" : index % 2 === 1 ? "balance" : "capture";
        const phone = phoneSize(project.slug);
        return <li key={project.slug} className={`intention-piece role-${role}`} data-tone={project.slug}>
          <div className="intention-stage">
            <span className="intention-num">0{index + 1}</span>
            <span className="intention-gem" aria-hidden="true" />
            <div className="intention-cluster">
              <div className="intention-laptop device-frame device-laptop">
                <img src={project.preview ?? project.cover} alt={`${project.name}: vista de escritorio`} width={1280} height={800} />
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
            <Link className="button dark intention-case" href={`/proyectos/${project.slug}/`}>Ver el caso <span className="sr-only">{project.name}</span><span aria-hidden="true">↗</span></Link>
          </div>
        </li>;
      })}
    </ol>
  </section>;
}
