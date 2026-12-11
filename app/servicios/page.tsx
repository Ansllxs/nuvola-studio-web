import Link from "next/link";
import { Footer, Header } from "../chrome";
import { packagePrice, packages, services } from "../content";
import Toolkit from "../toolkit";

export const metadata = { title: "Servicios", description: "Diseño web, desarrollo, rediseño y flujos a medida." };

export default function ServicesPage() {
  return <><Header /><main id="contenido" className="inner-page services-page" tabIndex={-1}>
    <div className="wrap inner-heading">
      <h1>Servicios<span>.</span></h1>
      <p>Diseño y desarrollo para que tu web presente lo que hacés y facilite el siguiente paso.</p>
    </div>
    <div className="wrap service-cards">
      {services.map((service) => <details key={service.id} className={`service-card service-${service.id}`}>
        <summary><span className="service-mark" aria-hidden="true" /><span>{service.title}</span><span className="service-plus" aria-hidden="true">+</span></summary>
        <div className="service-card-body"><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
      </details>)}
    </div>
    <section id="paquetes" className="packages wrap">
      <div className="section-heading"><h2>Paquetes<span>.</span></h2><p>Elegí un punto de partida para conversar sobre el alcance.</p></div>
      <div className="package-grid">{packages.map((item) => <article key={item.id} className={`package package-${item.id}`}>
        <p className="eyebrow">{packagePrice(item.price)}</p>
        <h3>{item.title}</h3><p>{item.description}</p>
        <ul>{item.includes.map((point) => <li key={point}>{point}</li>)}</ul>
        <Link className="button" href={`/contacto/?paquete=${item.id}`}>Cotizar <span className="sr-only">{item.title}</span><span aria-hidden="true">↗</span></Link>
      </article>)}</div>
    </section>
    <Toolkit />
  </main><Footer /></>;
}
