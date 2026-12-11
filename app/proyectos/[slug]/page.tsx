import { notFound } from "next/navigation";
import CaseStudy from "../../case-study";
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
      <CaseStudy project={project} />
    </main>
    <Footer />
  </>;
}
