import Link from "next/link";
import { projects } from "./content";

export default function ProjectWall() {
  return <section className="project-wall" aria-labelledby="wall-title">
    <div className="wrap wall-heading">
      <h2 id="wall-title">Tres proyectos<span>.</span></h2>
      <p>Soluciones energéticas, citas en una barbería y tours en Costa Rica.</p>
    </div>
    <div className="wrap wall-grid">
      {projects.map((project) => <article className={`wall-card ${project.slug}`} key={project.slug}>
        <Link href={`/proyectos/${project.slug}/`}>
          <div className="wall-image"><img src={project.cover} alt="" loading="lazy" /></div>
          <div className="wall-caption">
            <div><p className="eyebrow">{project.kind}</p><h3>{project.name}</h3></div>
            <span className="arrow-disc" aria-hidden="true">↗</span>
          </div>
        </Link>
      </article>)}
    </div>
  </section>;
}
