import Link from "next/link";
import { Suspense } from "react";
import BrandLoader from "./brand-loader";
import Contact from "./contact";
import { Footer, Header } from "./chrome";
import { services } from "./content";
import Magnetic from "./magnetic";
import PackageOptions from "./package-options";
import ProjectShowcase from "./project-showcase";
import Toolkit from "./toolkit";

const questions = [
  ["¿Qué necesito para empezar?", "Contame qué ofrecés, a quién querés llegar y qué te gustaría que la gente haga en la web. Si ya tenés logo, fotos, textos o un sitio, pueden servir como punto de partida."],
  ["¿Cómo se define el precio y el plazo?", "La cotización depende de las páginas, el contenido por preparar y las funciones que necesités. El alcance, los entregables y el plazo se acuerdan antes de empezar."],
  ["¿Podemos renovar una web que ya existe?", "Sí. Primero revisamos qué vale la pena conservar y dónde se pierde la gente. De ahí sale una propuesta para mejorar el contenido, el diseño o el código."],
  ["¿Puedo actualizar el contenido después?", "Podemos incluir una forma de editar contenido si lo necesitás. En la entrega revisamos qué podés cambiar y cómo pedir soporte cuando haga falta."],
];

const process = [
  ["Definimos el rumbo", "Conversamos sobre tu negocio y elegimos qué tiene que lograr la web."],
  ["Del boceto al prototipo", "Organizo el contenido, diseño las pantallas y revisamos el recorrido antes de programar."],
  ["Del prototipo al navegador", "Construyo el sitio y pruebo la navegación y las acciones principales en distintos tamaños de pantalla."],
  ["Entrega y siguientes pasos", "Revisamos la versión final y acordamos cómo vas a actualizar el contenido y qué soporte necesitás."],
];

export default function Home() {
  return <>
    <BrandLoader />
    <Header />
    <main id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> Diseño y desarrollo web · Costa Rica</p>
            <h1 id="hero-title"><span><b>Good design.</b></span><span><b>Better code.</b></span></h1>
            <p className="intro">Soy Angie. Diseño y desarrollo sitios web para que tu negocio se vea como es y tu gente encuentre lo que busca.</p>
            <div className="hero-actions">
              <Magnetic><a className="button lime" href="#proyectos">Explorá los proyectos <span aria-hidden="true">↘</span></a></Magnetic>
              <Magnetic><a href="/contacto/">Contame tu idea <span aria-hidden="true">↗</span></a></Magnetic>
            </div>
          </div>
          <div className="hero-art hero-drift" aria-hidden="true">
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

      <section className="work" aria-labelledby="work-title">
        <div className="folio-runway">
          <div id="proyectos" className="folio-anchor" tabIndex={-1} aria-label="Proyectos" />
          <div className="folio-frame">
            <div className="section-heading wrap">
              <div><p className="eyebrow">Portafolio</p><h2 id="work-title">Proyectos<span>.</span></h2></div>
              <p>Del diseño al navegador, cada proyecto empieza por entender qué necesita hacer la gente al entrar.</p>
            </div>
            <div className="folio-sheet folio-lime" aria-hidden="true">
              <span className="wrap">Better code.</span>
            </div>
            <div className="folio-sheet folio-violet" aria-hidden="true">
              <span className="wrap">Good design.</span>
            </div>
          </div>
        </div>
        <ProjectShowcase />
      </section>

      <section className="studio" id="estudio" tabIndex={-1}>
        <p className="studio-spine" aria-hidden="true">design &amp; development</p>
        <div className="wrap studio-grid">
          <div className="studio-poster" aria-hidden="true">
            <div /><div /><div /><span className="studio-asterisk">*</span>
            <svg className="draw-star" viewBox="0 0 80 80"><path d="M40 6 L47 33 L74 40 L47 47 L40 74 L33 47 L6 40 L33 33 Z" /></svg>
          </div>
          <div className="studio-copy">
            <p className="eyebrow">El estudio</p>
            <h2 className="kinetic-title"><span>Diseño</span> <span>con</span> <span>criterio</span> <span>técnico</span><span>.</span></h2>
            <p>Soy Angie, ingeniera de software y la persona detrás de Nuvola Studio. Trabajo el diseño y el desarrollo en el mismo proceso, desde lo que alguien ve en la primera pantalla hasta lo que pasa cuando hace clic.</p>
            <p>Podemos partir de una idea, mejorar un sitio que ya existe o llevar al navegador una tarea como pedir una cotización, explorar un catálogo o reservar una cita.</p>
            <a className="button dark" href="/servicios/">Conocé los servicios <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-shift"><div className="marquee-track">
        <span>Good design. Better code. <i>*</i> design &amp; development <i>*</i>&nbsp;</span>
        <span>Good design. Better code. <i>*</i> design &amp; development <i>*</i>&nbsp;</span>
      </div></div></div>

      <Toolkit />

      <section className="services" id="servicios" tabIndex={-1}>
        <div className="wrap service-grid">
          <div className="service-heading"><p className="eyebrow">Servicios</p><h2>Lo que<br />hago<span>.</span></h2></div>
          <div className="service-list">{services.map(({ id, title, description }, index) =>
            <article key={id}><span className="eyebrow">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>
          )}<Link className="button lime" href="/servicios/">Ver todos los servicios <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="packages wrap" id="paquetes" tabIndex={-1}>
        <div className="section-heading">
          <div><p className="eyebrow">Paquetes</p><h2>¿Qué necesitás<span>?</span></h2></div>
          <p>Elegí un punto de partida. El precio se define según las páginas, el contenido y las funciones que necesités.</p>
        </div>
        <PackageOptions />
      </section>

      <section id="proceso" className="process" tabIndex={-1}>
        <div className="wrap process-grid">
          <div className="process-intro"><p className="eyebrow">Proceso</p><h2>Del boceto al navegador<span>.</span></h2></div>
          <ol>{process.map(([title, description], index) =>
            <li key={title}><span className="number" aria-hidden="true">0{index + 1}</span><span className="process-gem" aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>
          )}</ol>
        </div>
      </section>

      <section className="faq wrap" id="preguntas" tabIndex={-1}>
        <div className="section-heading">
          <div><p className="eyebrow">Antes de empezar</p><h2>Preguntas frecuentes<span>.</span></h2></div>
          <p>Lo que conviene conversar antes de cotizar o arrancar el diseño.</p>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </section>

      <Suspense fallback={null}><Contact /></Suspense>
    </main>
    <Footer />
  </>;
}
