import Link from "next/link";
import { Suspense } from "react";
import BrandLoader from "./brand-loader";
import Contact from "./contact";
import { Footer, Header } from "./chrome";
import { servicesFor } from "./localized-content";
import { routes, type Locale } from "./language";
import Magnetic from "./magnetic";
import PackageOptions from "./package-options";
import ProjectShowcase from "./project-showcase";
import Toolkit from "./toolkit";

const englishQuestions = [
  ["What do I need to get started?", "Tell me what you offer, who you want to reach and what you’d like people to do on your site. If you have a logo, photos, copy or an existing site, we can start there."],
  ["How much will it cost and how long will it take?", "The quote depends on the pages, content and features you need. We agree on the scope, deliverables and timeline before we start."],
  ["Can we redesign an existing site?", "Yes. We start by looking at what’s worth keeping and where people get stuck. Then I suggest changes to the content, design or code."],
  ["Can I update the content later?", "We can include editing tools if you need them. At handoff we’ll walk through what you can change yourself and how to get support."],
];

const englishProcess = [
  ["Setting the direction", "We talk about your business and decide what your website needs to accomplish."],
  ["From sketch to prototype", "I organize the content and design the screens. We walk through the prototype together before development starts."],
  ["From prototype to browser", "I build the site and test the navigation and main interactions across different screen sizes."],
  ["Handoff and next steps", "We review the site together and plan how you’ll update it and what support you’ll need."],
];

const spanishQuestions = [
  ["¿Qué necesito para empezar?", "Contame qué ofrecés, a quién querés llegar y qué te gustaría que la gente haga en la web. Si ya tenés logo, fotos, textos o un sitio, pueden servir como punto de partida."],
  ["¿Cómo se define el precio y el plazo?", "La cotización depende de las páginas, el contenido por preparar y las funciones que necesités. El alcance, los entregables y el plazo se acuerdan antes de empezar."],
  ["¿Podemos renovar una web que ya existe?", "Sí. Primero revisamos qué vale la pena conservar y dónde se pierde la gente. De ahí sale una propuesta para mejorar el contenido, el diseño o el código."],
  ["¿Puedo actualizar el contenido después?", "Podemos incluir una forma de editar contenido si lo necesitás. En la entrega revisamos qué podés cambiar y cómo pedir soporte cuando haga falta."],
];

const spanishProcess = [
  ["Definimos el rumbo", "Conversamos sobre tu negocio y elegimos qué tiene que lograr la web."],
  ["Del boceto al prototipo", "Organizo el contenido, diseño las pantallas y revisamos el recorrido antes de programar."],
  ["Del prototipo al navegador", "Construyo el sitio y pruebo la navegación y las acciones principales en distintos tamaños de pantalla."],
  ["Entrega y siguientes pasos", "Revisamos la versión final y acordamos cómo vas a actualizar el contenido y qué soporte necesitás."],
];

export default function Home({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const services = servicesFor(locale);
  const questions = en ? englishQuestions : spanishQuestions;
  const process = en ? englishProcess : spanishProcess;
  const links = routes[locale];
  return <>
    <BrandLoader />
    <Header />
    <main id="contenido" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" /> {en ? "Web design and development · Costa Rica" : "Diseño y desarrollo web · Costa Rica"}</p>
            <h1 id="hero-title"><span><b>Good design.</b></span><span><b>Better code.</b></span></h1>
            <p className="intro">{en ? "Your brand has a voice. We bring it to life on the web, from the first sketch to the final click." : "Tu marca tiene una voz. Le damos forma en la web, desde el primer boceto hasta el último clic."}</p>
            <div className="hero-actions">
              <Magnetic><a className="button lime" href="#proyectos">{en ? "Explore the work" : "Explorá los proyectos"} <span aria-hidden="true">↘</span></a></Magnetic>
              <Magnetic><a href={links.contact}>{en ? "Share your idea" : "Contame tu idea"} <span aria-hidden="true">↗</span></a></Magnetic>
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
          <div id="proyectos" className="folio-anchor" tabIndex={-1} aria-label={en ? "Projects" : "Proyectos"} />
          <div className="folio-frame">
            <div className="section-heading wrap">
              <div><p className="eyebrow">{en ? "Portfolio" : "Portafolio"}</p><h2 id="work-title">{en ? "Projects" : "Proyectos"}<span>.</span></h2></div>
              <p>{en ? "Solar power, a barbershop and tours in La Fortuna. Meet the brands behind our work." : "Energía solar, una barbería y tours en La Fortuna. Conocé las marcas detrás de cada sitio."}</p>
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
            <p className="eyebrow">{en ? "The studio" : "El estudio"}</p>
            <h2 className="kinetic-title"><span>{en ? "Design" : "Diseño"}</span> <span>{en ? "with" : "con"}</span> <span>{en ? "technical" : "criterio"}</span> <span>{en ? "insight" : "técnico"}</span><span>.</span></h2>
            <p>{en ? "Angie Alpízar leads Nuvola Studio. Her background in computer engineering and cybersecurity shapes the studio’s approach to interface design." : "Angie Alpízar dirige Nuvola Studio. Su formación en computación y ciberseguridad orienta el diseño de interfaces del estudio."}</p>
            <p>{en ? "We can start with an idea, improve an existing site or bring a task online, like requesting a quote, browsing a catalog or booking an appointment." : "Podemos partir de una idea, mejorar tu sitio o llevar a la web algo que hoy hacés por aparte, como cotizar un servicio o agendar una cita."}</p>
            <div className="studio-actions">
              <a className="button dark" href={links.profile}>{en ? "About Angie" : "Sobre Angie"} <span aria-hidden="true">↗</span></a>
              <a href={links.services}>{en ? "Explore services" : "Conocé los servicios"} <span aria-hidden="true">↗</span></a>
            </div>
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
          <div className="service-heading"><p className="eyebrow">{en ? "Services" : "Servicios"}</p><h2>{en ? <>What<br />I do</> : <>Lo que<br />hago</>}<span>.</span></h2></div>
          <div className="service-list">{services.map(({ id, title, description }, index) =>
            <article key={id}><span className="eyebrow">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>
          )}<Link className="button lime" href={links.services}>{en ? "See all services" : "Ver todos los servicios"} <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="packages wrap" id="paquetes" tabIndex={-1}>
        <div className="section-heading">
          <div><p className="eyebrow">{en ? "Packages" : "Paquetes"}</p><h2>{en ? "What do you need" : "¿Qué necesitás"}<span>?</span></h2></div>
          <p>{en ? "Pick a starting point. Pricing depends on the pages, content and features you need." : "Elegí un punto de partida. El precio se define según las páginas, el contenido y las funciones que necesités."}</p>
        </div>
        <PackageOptions />
      </section>

      <section id="proceso" className="process" tabIndex={-1}>
        <div className="wrap process-grid">
          <div className="process-intro"><p className="eyebrow">{en ? "Process" : "Proceso"}</p><h2>{en ? "From sketch to browser" : "Del boceto al navegador"}<span>.</span></h2></div>
          <ol>{process.map(([title, description], index) =>
            <li key={title}><span className="number" aria-hidden="true">0{index + 1}</span><span className="process-gem" aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></li>
          )}</ol>
        </div>
      </section>

      <section className="faq wrap" id="preguntas" tabIndex={-1}>
        <div className="section-heading">
          <div><p className="eyebrow">{en ? "Before we start" : "Antes de empezar"}</p><h2>{en ? "Common questions" : "Preguntas frecuentes"}<span>.</span></h2></div>
          <p>{en ? "A few things worth talking through before we price or design your site." : "Lo que conviene conversar antes de cotizar o arrancar el diseño."}</p>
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
    <Footer locale={locale} />
  </>;
}
