import { Footer, Header } from "./chrome";
import { routes, type Locale } from "./language";
import ProfileHighlights from "./profile-highlights";
import { ChannelMark } from "./marks";
import Hackathons from "./profile-hackathons";
import ProfileHistory from "./profile-history";
import styles from "./profile.module.css";

const profiles = [
  {
    name: "LinkedIn", href: "https://www.linkedin.com/in/angie-mariela/",
    mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="4.3" cy="4.4" r="2.2" />
      <path d="M2.4 8h3.8v13.5H2.4zM9 8h3.7v1.8c.8-1.3 2.3-2.2 4.3-2.2 4 0 4.9 2.6 4.9 6v7.9H18V14c0-1.8-.3-3-2.3-3-1.9 0-2.8 1.3-2.8 3.4v7.1H9z" />
    </svg>,
  },
  {
    name: "GitHub", href: "https://github.com/Ansllxs",
    mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.4A10.7 10.7 0 0 0 8.6 22.2c.5.1.7-.2.7-.5v-2c-3 .7-3.6-1.3-3.6-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1 .1 1.6 1.1 1.6 1.1.9 1.7 2.4 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.4-.3-4.9-1.2-4.9-5.3 0-1.2.4-2.2 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.1 10.1 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.7 1.1 1.7 1.1 2.9 0 4.1-2.5 5-4.9 5.3.4.4.7 1 .7 2v2.9c0 .3.2.6.7.5A10.7 10.7 0 0 0 12 1.4Z" />
    </svg>,
  },
  {
    name: "Instagram", href: "https://www.instagram.com/an.alpizar/",
    mark: <ChannelMark id="instagram" />,
  },
  {
    name: "X", href: "https://x.com/AnsAlpizar",
    mark: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M2 2.5h6.2l5.1 6.9 6-6.9h2.3l-7.2 8.2L22 21.5h-6.2l-5.5-7.6-6.6 7.6H1.4l7.8-9L2 2.5Zm3.1 1.6 11.5 15.8h2.3L7.4 4.1Z" />
    </svg>,
  },
];

function Portrait({ en }: { en: boolean }) {
  return <div className={styles.portrait}>
    <svg className={styles.cutout} viewBox="0 0 500 500" role="img"
      aria-label={en ? "Illustrated portrait of Angie Alpízar" : "Retrato ilustrado de Angie Alpízar"}>
      <defs>
        <clipPath id="angie-portrait">
          <circle cx="250" cy="250" r="212" />
          {Array.from({ length: 12 }, (_, i) =>
            <circle key={i} cx="250" cy="78" r="78" transform={`rotate(${30 * i} 250 250)`} />)}
        </clipPath>
      </defs>
      <image href="/media/angie-alpizar.webp" width="500" height="500" clipPath="url(#angie-portrait)" />
    </svg>
    <svg className={styles.seal} viewBox="0 0 140 140" aria-hidden="true">
      <circle fill="var(--lime)" cx="70" cy="70" r="70" />
      <path id="angie-seal" d="M70 17A53 53 0 1 1 69.99 17" fill="none" />
      <text fill="currentColor" fontSize="12" fontWeight="700" letterSpacing="1.1">
        <textPath href="#angie-seal" textLength="331">NUVOLA STUDIO · DESIGN &amp; DEVELOPMENT · </textPath>
      </text>
      <path d="M70 32v76M32 70h76M43 43l54 54m0-54-54 54" fill="none" stroke="currentColor" strokeWidth="8" />
    </svg>
  </div>;
}

export default function Profile({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const links = routes[locale];
  const timeline = [
    {
      year: "2026",
      date: en ? "June 2026 – present" : "Junio de 2026 – actualidad",
      title: "Nuvola Studio",
      detail: en ? "Founder, designer and developer" : "Fundadora, diseñadora y desarrolladora",
      note: en
        ? "Independent studio specializing in interface design and web development for businesses."
        : "Estudio independiente especializado en diseño de interfaces y desarrollo web para empresas y emprendimientos.",
    },
    {
      year: "2025",
      date: en ? "2025 – present" : "2025 – actualidad",
      title: en ? "Computer Engineering" : "Ingeniería en Computación",
      detail: "Tecnológico de Costa Rica (TEC)",
      note: en ? "Expected graduation in 2029" : "Graduación prevista para 2029",
    },
    {
      year: "2022",
      date: "2022 – 2024",
      title: en ? "Technical Diploma in Cybersecurity" : "Técnico Medio en Ciberseguridad",
      detail: "Colegio Técnico Profesional de Hojancha",
    },
  ];

  return <>
    <Header />
    <main id="contenido" tabIndex={-1} className={styles.main}>
      <div className={`wrap ${styles.intro}`}>
        <a className={styles.back} href={links.home + "#estudio"}>
          <span aria-hidden="true">←</span>{en ? "Back to the studio" : "Volver al estudio"}
        </a>
        <h1 className={styles.name}>Angie <span>Alpízar.</span></h1>
        <Portrait en={en} />
        <div className={styles.bio}>
          <p className={styles.role}>{en ? "Founder of Nuvola Studio" : "Fundadora de Nuvola Studio"}</p>
          <p>{en
            ? "Angie studies Computer Engineering at TEC and holds a technical diploma in cybersecurity. She specializes in interface design and frontend development, with a focus on usability and privacy."
            : "Estudiante de Ingeniería en Computación en el TEC y técnica en ciberseguridad. Se especializa en diseño de interfaces y desarrollo frontend, con énfasis en usabilidad y privacidad."}</p>
          <div className={styles.actions}>
            <a className="button" href="/Angie-Alpizar-CV.pdf" download="Angie-Alpizar-CV.pdf" hrefLang="es" type="application/pdf"
              aria-label={en ? "Download CV in Spanish (PDF)" : "Descargar CV en español (PDF)"}>
              {en ? "Download CV" : "Descargar CV"}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </svg>
            </a>
            <ul className={styles.socials} aria-label={en ? "Personal profiles" : "Redes personales"}>
              {profiles.map(({ name, href, mark }) => <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>{mark}</a>
              </li>)}
            </ul>
          </div>
        </div>
      </div>

      <ProfileHistory locale={locale} entries={timeline} />
      <Hackathons locale={locale} />
      <section className={`wrap ${styles.work}`} id="trabajo">
        <h2>{en ? "Selected work" : "Proyectos web"}<span>.</span></h2>
        <ProfileHighlights locale={locale} />
        <a className={styles.contact} href={links.contact}>{en ? "Get in touch" : "Contactar al estudio"} <span aria-hidden="true">↗</span></a>
      </section>
    </main>
    <Footer locale={locale} />
  </>;
}
