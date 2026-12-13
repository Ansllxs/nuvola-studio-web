import { notFound } from "next/navigation";
import CaseStudy from "./case-study";
import { Footer, Header } from "./chrome";
import { projectsFor } from "./localized-content";
import type { Locale } from "./language";

export type ProjectParams = { params: Promise<{ slug: string }> };

export function projectMetadata(locale: Locale, slug: string) {
  const project = projectsFor(locale).find(item => item.slug === slug);
  return project ? { title: project.name, description: project.description } : {};
}

export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = projectsFor(locale).find(item => item.slug === slug);
  if (!project) notFound();
  return <>
    <Header />
    <main id="contenido" tabIndex={-1} className={`case-enter ${project.slug}`}>
      <CaseStudy project={project} locale={locale} />
    </main>
    <Footer locale={locale} />
  </>;
}
