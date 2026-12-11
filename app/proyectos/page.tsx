import { Footer, Header } from "../chrome";
import ProjectShowcase from "../project-showcase";
import ProjectWall from "../project-wall";

export const metadata = { title: "Proyectos", description: "Explorá los casos de Bioenergy, COELI y Morpho Adventures." };

export default function ProjectsPage() {
  return <><Header /><main id="contenido" className="inner-page" tabIndex={-1}>
    <div className="wrap inner-heading">
      <h1>Proyectos<span>.</span></h1>
      <p>Recorré los proyectos de Nuvola Studio y abrí cada caso para conocer las decisiones de diseño y desarrollo.</p>
    </div>
    <ProjectShowcase />
    <ProjectWall />
  </main><Footer /></>;
}
