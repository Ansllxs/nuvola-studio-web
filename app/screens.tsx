import { Suspense } from "react";
import { Footer, Header } from "./chrome";
import Contact from "./contact";
import Intention from "./intention";
import { servicesFor } from "./localized-content";
import type { Locale } from "./language";
import PackageOptions from "./package-options";
import ProjectShowcase from "./project-showcase";
import SwipeRow from "./swipe-row";
import Toolkit from "./toolkit";

type Props = { locale: Locale };

export function ProjectsPage({ locale }: Props) {
  const en = locale === "en";
  return <><Header /><main id="contenido" className="inner-page projects-page" tabIndex={-1}>
    <div className="wrap inner-heading">
      <p className="eyebrow">{en ? "Selected work" : "Proyectos seleccionados"}</p>
      <h1 id="intention-title">{en ? "The brands behind the work" : "Las marcas detrás de los sitios"}<span>.</span></h1>
      <p>{en ? "Get to know each brand and see how we brought its work to the web." : "Conocé qué hace cada marca y cómo llevamos su trabajo a la web."}</p>
    </div>
    <Intention locale={locale} />
  </main><Footer locale={locale} /></>;
}

export function ServicesPage({ locale }: Props) {
  const en = locale === "en";
  const services = servicesFor(locale);
  return <><Header /><main id="contenido" className="inner-page services-page" tabIndex={-1}>
    <div className="wrap inner-heading">
      <h1>{en ? "Services" : "Servicios"}<span>.</span></h1>
      <p>{en ? "Design and development that show people what you do and make it easy to take the next step." : "Diseño y desarrollo para que tu web presente lo que hacés y facilite el siguiente paso."}</p>
    </div>
    <div className="wrap">
      <SwipeRow label={en ? "Services" : "Servicios"} labels={services.map(item => item.title)} className="service-cards">
        {services.map((service) => <details key={service.id} className={`service-card service-${service.id}`}>
          <summary><span className="service-mark" aria-hidden="true" /><span>{service.title}</span><span className="service-plus" aria-hidden="true">+</span></summary>
          <div className="service-card-body"><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
        </details>)}
      </SwipeRow>
    </div>
    <section id="paquetes" className="packages wrap">
      <div className="section-heading"><h2>{en ? "Packages" : "Paquetes"}<span>.</span></h2><p>{en ? "Pick a starting point and we’ll work out the scope together." : "Elegí un punto de partida para conversar sobre el alcance."}</p></div>
      <PackageOptions />
    </section>
    <Toolkit />
  </main><Footer locale={locale} /></>;
}

export function ContactPage({ locale }: Props) {
  return <><Header /><main id="contenido" className="inner-page contact-page" lang={locale} tabIndex={-1}>
    <Suspense fallback={null}><Contact dedicated /></Suspense>
  </main><Footer locale={locale} /></>;
}

export function CompactPage({ locale }: Props) {
  return <><Header /><main id="contenido" className="compact-page" tabIndex={-1}>
    <h1 className="sr-only">{locale === "en" ? "Mobile project previews" : "Vista compacta de proyectos"}</h1>
    <ProjectShowcase startCompact />
  </main><Footer locale={locale} /></>;
}
