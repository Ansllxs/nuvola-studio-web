import { ProjectPage, projectMetadata, type ProjectParams } from "../../../project-page";
import { projects } from "../../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectParams) {
  return projectMetadata("en", (await params).slug);
}

export default async function Page({ params }: ProjectParams) {
  return <ProjectPage locale="en" slug={(await params).slug} />;
}
