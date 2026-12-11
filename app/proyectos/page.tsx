import { Footer, Header } from "../chrome";
import Intention from "../intention";

export const metadata = { title: "Proyectos", description: "Explorá los casos de Bioenergy, COELI y Morpho Adventures." };

export default function ProjectsPage() {
  return <><Header /><main id="contenido" className="inner-page projects-page" tabIndex={-1}>
    <div className="wrap inner-heading">
      <p className="eyebrow">Selected work</p>
      <h1 id="intention-title">Made with intention.</h1>
      <p>Recorré los proyectos de Nuvola Studio y abrí cada caso para conocer las decisiones de diseño y desarrollo.</p>
    </div>
    <Intention />
  </main><Footer /></>;
}
