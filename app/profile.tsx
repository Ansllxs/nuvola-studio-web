import { Footer, Header } from "./chrome";
import { routes, type Locale } from "./language";
import ProfileHighlights from "./profile-highlights";
import { ChannelMark } from "./marks";
import SwipeRow from "./swipe-row";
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

function Ribbon() {
  return <svg className={styles.ribbon} aria-hidden="true" viewBox="0 0 1400 1000" preserveAspectRatio="none">
    <defs>
      <linearGradient id="profile-fold" x1="0" x2="0.15" y1="0" y2="1">
        <stop stopColor="#221970" />
        <stop offset=".23" stopColor="#4938f5" />
        <stop offset=".45" stopColor="#9589ff" />
        <stop offset=".61" stopColor="#4938f5" />
        <stop offset=".85" stopColor="#231986" />
        <stop offset="1" stopColor="#191919" />
      </linearGradient>
      <g id="profile-wave">
        <path fill="url(#profile-fold)" d="M-140 63C445 221-278 675 347 898L370 1078C-433 753 246 310-140 295Z" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} fill="none" stroke="#f8f6ee" opacity=".28"
          d={`M-140 ${63 + i * 19}C${445 - i * 17} ${221 + i * 7} ${-278 - i * 13} ${675 + i * 6} ${347 + i * 2} ${898 + i * 15}`} />)}
      </g>
    </defs>
    <use href="#profile-wave" />
    <use href="#profile-wave" transform="translate(1400,930) rotate(180)" />
  </svg>;
}

function SectionIcon({ name }: { name: "work" | "school" | "code" }) {
  const paths = {
    work: "M4 7h16v13H4z M9 7V4h6v3 M4 12q8 4 16 0 M12 12v4",
    school: "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8",
    code: "M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18",
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export default function Profile({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const links = routes[locale];
  const education = [
    {
      date: en ? "2025 – present" : "2025 – actualidad",
      title: en ? "Computer Engineering" : "Ingeniería en Computación",
      school: "Tecnológico de Costa Rica (TEC) · Cartago",
      note: en ? "Expected graduation in 2029" : "Graduación prevista para 2029",
    },
    {
      date: "2022 – 2024",
      title: en ? "Cybersecurity" : "Ciberseguridad",
      school: "Colegio Técnico Profesional de Hojancha",
      note: en ? "Technical diploma earned in 2024" : "Título de Técnico Medio obtenido en 2024",
    },
  ];

  return <div className={styles.page}>
    <Header />
    <main id="contenido" tabIndex={-1} className={styles.main}>
      <Ribbon />
      <a className={styles.back} href={links.home + "#estudio"}>
        <span aria-hidden="true">←</span>{en ? "Back to the studio" : "Volver al estudio"}
      </a>
      <div className={styles.intro}>
        <div className={styles.portrait}>
          <img src="/media/angie-alpizar.webp" width="900" height="900" fetchPriority="high"
            alt={en ? "Illustrated portrait of Angie Alpízar" : "Retrato ilustrado de Angie Alpízar"} />
        </div>
        <div className={styles.bio}>
          <p className={`eyebrow ${styles.location}`}>{en ? "Web design" : "Diseño web"} · Frontend · Web3</p>
          <h1>{en ? "Hi, I’m" : "Hola, soy"} <span>Angie Alpízar.</span></h1>
          <p className={styles.role}>{en ? "Founder of Nuvola Studio" : "Fundadora de Nuvola Studio"} · Cartago, Costa Rica</p>
          <p>{en
            ? "I study Computer Engineering at TEC and run Nuvola Studio. I take websites from the first sketch in Figma to the code behind each interaction. I’ve also been part of award-winning teams at Stellar and Solana hackathons."
            : "Estudio Ingeniería en Computación en el TEC y dirijo Nuvola Studio. Diseño y desarrollo sitios web, desde el primer boceto en Figma hasta el código detrás de cada interacción. También he formado parte de equipos premiados en hackathons de Stellar y Solana."}</p>
          <div className={styles.actions}>
            <a className="button lime" href="/Angie-Alpizar-CV.pdf" download="Angie-Alpizar-CV.pdf" hrefLang="es" type="application/pdf"
              aria-label={en ? "Download CV in Spanish (PDF)" : "Descargar CV en español (PDF)"}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </svg>
              {en ? "Download CV" : "Descargar CV"}
            </a>
            <ul className={styles.socials} aria-label={en ? "Personal profiles" : "Redes personales"}>
              {profiles.map(({ name, href, mark }) => <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>{mark}</a>
              </li>)}
            </ul>
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <h2><SectionIcon name="school" />{en ? "Education" : "Formación académica"}</h2>
        <SwipeRow className={styles.pair} label={en ? "Education" : "Formación académica"} labels={education.map(item => item.title)}>
          {education.map(item => <article className={styles.entry} key={item.title}>
            <p className="eyebrow">{item.date}</p>
            <h3>{item.title}</h3>
            <p>{item.school}</p>
            <p className={styles.note}>{item.note}</p>
          </article>)}
        </SwipeRow>
      </section>

      <section className={styles.section}>
        <h2><SectionIcon name="work" />{en ? "Work experience" : "Experiencia profesional"}</h2>
        <article className={styles.job}>
          <div>
            <p className="eyebrow">{en ? "June 2026 – present" : "Junio 2026 – actualidad"}</p>
            <h3>Nuvola Studio</h3>
            <p className={styles.role}>{en ? "Founder, web designer and developer" : "Fundadora, diseñadora y desarrolladora web"}</p>
            <a href={links.contact}>{en ? "Get in touch" : "Escribime"} <span aria-hidden="true">↗</span></a>
          </div>
          <div>
            <p>{en
              ? "I work with businesses to design new websites and improve existing ones. I plan the navigation, design the interface and connect it to the data behind it. Then I test each step on phones, tablets and computers."
              : "Trabajo con negocios y emprendimientos que quieren crear o renovar su sitio. Organizo el contenido, diseño las pantallas y las conecto con la base de datos. Después pruebo cada recorrido en celular, tableta y computadora."}</p>
            <ul aria-label={en ? "Design and development skills" : "Diseño y desarrollo"}>
              {["Figma", "JavaScript", "Next.js", "PostgreSQL", "Firebase"].map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        </article>
      </section>

      <section className={styles.section} id="trabajo">
        <h2><SectionIcon name="code" />{en ? "Projects and awards" : "Proyectos y premios"}</h2>
        <ProfileHighlights locale={locale} />
      </section>
    </main>
    <Footer locale={locale} />
  </div>;
}
