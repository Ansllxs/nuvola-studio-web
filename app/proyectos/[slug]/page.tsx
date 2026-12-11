import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../chrome";
import { projects } from "../../content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return <>
    <Header />
    <main id="contenido" tabIndex={-1} className={`case-enter ${project.slug}`}>
      <section className={`case-hero ${project.slug}`}>
        <div className="wrap">
          <Link className="back" href="/proyectos/">← Volver a proyectos</Link>
          <p className="eyebrow">{project.kind}</p>
          <h1>{project.name}</h1>
          <p className="case-description">{project.description}</p>
          <div className="case-made">
            <p className="eyebrow">{project.practice}</p>
            <p>{project.detail}</p>
          </div>
        </div>
      </section>
      <section className="case-body wrap" aria-labelledby="recorrido">
        <div className="journey-intro">
          <p className="eyebrow">Cómo se recorre</p>
          <h2 id="recorrido">{project.walkTitle}<span>.</span></h2>
        </div>
        <ol className={`journey journey-${project.slug}`}>
          {project.gallery.map((item, index) => <li className="step" key={item.file}>
            <div className="step-copy">
              <p className="eyebrow">Paso {String(index + 1).padStart(2, "0")}</p>
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </div>
            <a className="step-frame" href={`/media/${item.file}`} aria-label={`Abrir imagen completa: ${item.label}`}>
              <img src={`/media/${item.file}`} alt={`${item.label} de ${project.name}`} width={item.width} height={item.height} loading={index === 0 ? "eager" : "lazy"} />
            </a>
          </li>)}
        </ol>
        <Link className="button dark" href="/contacto/">Hablemos de tu proyecto <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
    <Footer />
  </>;
}
