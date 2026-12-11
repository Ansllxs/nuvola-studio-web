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
    <main id="contenido" tabIndex={-1}>
      <section className={`case-hero ${project.slug}`}>
        <div className="wrap">
          <Link className="back" href="/#proyectos">← Volver a proyectos</Link>
          <p className="eyebrow">{project.kind}</p><h1>{project.name}</h1>
          <p className="case-description">{project.description}</p>
        </div>
      </section>
      <section className="case-body wrap" aria-labelledby="galeria">
        <h2 id="galeria">Pantallas del proyecto<span>.</span></h2><p>{project.detail}</p>
        <div className={`gallery gallery-${project.slug}`}>
          {project.gallery.map((item) => <figure key={item.file}>
            <a href={`/media/${item.file}`} aria-label={`Abrir imagen completa: ${item.label}`}>
              <img src={`/media/${item.file}`} alt={`${item.label} de ${project.name}`} width={item.width} height={item.height} loading="lazy" />
            </a>
            <figcaption>{item.label}</figcaption>
          </figure>)}
        </div>
        <Link className="button dark" href="/#contacto">Hablemos de tu proyecto <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
    <Footer />
  </>;
}
