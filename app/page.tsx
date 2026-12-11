import Link from "next/link";
import Contact from "./contact";
import { Footer, Header } from "./chrome";
import { packagePrice, packages, projects } from "./content";

const services = [
  ["Diseño web", "Diseño interfaces, estructuras de contenido y prototipos para que tu web se entienda desde la primera pantalla."],
  ["Desarrollo web", "Llevo el diseño al navegador y cuido cómo funciona en celular, con teclado y en pantallas grandes."],
  ["Funcionalidades a medida", "Diseño y desarrollo flujos como reservas, catálogos o integraciones según lo que necesités resolver."],
];

const process = [
  ["Definimos el rumbo", "Conversamos sobre tu negocio y elegimos qué tiene que lograr la web."],
  ["Del boceto al prototipo", "Organizo el contenido, diseño las pantallas y revisamos el recorrido antes de programar."],
  ["Del prototipo al navegador", "Construyo el sitio y pruebo la navegación y las acciones principales en distintos tamaños de pantalla."],
  ["Entrega y siguientes pasos", "Revisamos la versión final y acordamos cómo vas a actualizar el contenido y qué soporte necesitás."],
];

export default function Home() {
  return <>
    <Header />
    <main id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> Diseño y desarrollo web · Costa Rica</p>
            <h1 id="hero-title"><span>Good design.</span><span>Better code.</span></h1>
            <p className="intro">Soy Angie. Diseño y desarrollo sitios web para que tu negocio se vea como es y tu gente encuentre lo que busca.</p>
            <a className="button lime" href="#proyectos">Explorá los proyectos <span aria-hidden="true">↘</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="artwork">
              <div className="poster-grid" />
              <span className="art-corner corner-top">+</span><span className="art-corner corner-bottom">+</span>
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="monogram"><img src="/media/monograma-violeta.svg" alt="" width="250" height="250" fetchPriority="high" /></div>
              <div className="step-shape" /><div className="orange-module" />
            </div>
          </div>
        </div>
      </section>

      <section className="work wrap" id="proyectos">
        <div className="section-heading">
          <div><p className="eyebrow">Portafolio</p><h2>Proyectos<span>.</span></h2></div>
          <p>Del diseño al navegador, cada proyecto empieza por entender qué necesita hacer la gente al entrar.</p>
        </div>
        <div className="work-grid">
          {projects.map((project) => <article className={`project ${project.slug}`} key={project.slug}>
            <Link className="project-link" href={`/proyectos/${project.slug}/`}>
              <div className="project-art" aria-hidden="true">
                <div className="project-rings" />
                <div className="site-window">
                  <div className="window-bar"><i /><i /><i /></div>
                  <img src={project.cover} alt="" width={project.slug === "bioenergy" ? 420 : 926} height={project.slug === "bioenergy" ? 831 : 550} loading="lazy" />
                </div>
              </div>
              <div className="project-info">
                <div><p className="eyebrow">{project.kind}</p><h3>{project.name}</h3><p>{project.description}</p></div>
                <span className="arrow-disc" aria-hidden="true">↗</span>
              </div>
            </Link>
          </article>)}
          <article className="pending"><div><h3>Próximo proyecto</h3><p>Pendiente de confirmación.</p></div><span aria-hidden="true">+</span></article>
        </div>
      </section>

      <section className="services" id="servicios">
        <div className="wrap service-grid">
          <div className="service-heading"><p className="eyebrow">Servicios</p><h2>Lo que<br />hago<span>.</span></h2></div>
          <div className="service-list">{services.map(([title, description], index) =>
            <article key={title}><span className="eyebrow">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>
          )}</div>
        </div>
      </section>

      <section className="packages wrap" id="paquetes">
        <div className="section-heading">
          <div><p className="eyebrow">Paquetes</p><h2>¿Qué necesitás<span>?</span></h2></div>
          <p>Elegí un punto de partida. El precio se define según las páginas, el contenido y las funciones que necesités.</p>
        </div>
        <div className="package-grid">
          {packages.map((item) => <article key={item.id} className={`package package-${item.id}`}>
            <div className="package-symbol" aria-hidden="true"><i /><i /><i /></div>
            <p className="eyebrow">{packagePrice(item.price)}</p>
            <h3>{item.title}</h3><p>{item.description}</p>
            <ul>{item.includes.map((include) => <li key={include}>{include}</li>)}</ul>
            <a className="button" data-package={item.id} href="#contacto">Cotizar <span className="sr-only">{item.title}</span><span aria-hidden="true">↗</span></a>
          </article>)}
        </div>
      </section>

      <section id="proceso" className="process">
        <div className="wrap process-grid">
          <div className="process-intro"><p className="eyebrow">Proceso</p><h2>Del boceto al navegador<span>.</span></h2></div>
          <ol>{process.map(([title, description], index) =>
            <li key={title}><span className="number" aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></li>
          )}</ol>
        </div>
      </section>

      <Contact />
    </main>
    <Footer />
  </>;
}
