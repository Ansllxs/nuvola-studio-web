import { Footer, Header } from "../../chrome";
import ProjectShowcase from "../../project-showcase";

export const metadata = { title: "Vista compacta", description: "Vista previa para celular de los proyectos de Nuvola Studio." };

export default function CompactProjectsPage() {
  return <><Header /><main id="contenido" className="compact-page" tabIndex={-1}>
    <h1 className="sr-only">Vista compacta de proyectos</h1>
    <ProjectShowcase startCompact />
  </main><Footer /></>;
}
