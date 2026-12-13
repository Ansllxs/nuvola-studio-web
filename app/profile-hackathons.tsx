import type { Locale } from "./language";
import SwipeRow from "./swipe-row";
import styles from "./profile-hackathons.module.css";

function AwardSeal({ value, caption }: { value: string; caption: string }) {
  return <div className={styles.seal} aria-hidden="true">
    <svg viewBox="0 0 144 144" fill="currentColor">
      <g className={styles.rosette}>
        <circle cx="72" cy="72" r="65" />
        {Array.from({ length: 24 }, (_, i) =>
          <circle key={i} cx="72" cy="9.5" r="8.5" transform={`rotate(${15 * i} 72 72)`} />)}
        <circle cx="72" cy="72" r="59" fill="none" stroke="var(--paper)" strokeWidth="1.5" strokeDasharray="2 4" />
        <circle cx="72" cy="72" r="54" fill="none" stroke="var(--paper)" strokeWidth="1" />
      </g>
      <path fill="var(--paper)" d="M72 23q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11ZM72 104q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z" />
    </svg>
    <strong>{value}</strong>
    <span>{caption}</span>
  </div>;
}

export default function Hackathons({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const entries = [
    {
      name: "Kumo",
      event: "Dev3pack Hackathon · 2026",
      overview: en
        ? "Kumo lets people sign a USDC payment on their phone while offline. The app stores the signed order and sends it to Solana for confirmation when the connection returns."
        : "Kumo permite firmar un pago en USDC desde el celular sin conexión a internet. La aplicación guarda la orden y la envía a Solana para su confirmación cuando vuelve la señal.",
      value: en ? "2nd" : "2.º",
      caption: en ? "Place" : "Lugar",
      award: en ? "Second place in the Solana Mobile track." : "Segundo lugar en Solana Mobile.",
      category: "Solana Mobile",
      note: en ? "Selected for the accelerator program" : "Selección para el programa de aceleración",
      href: "https://github.com/KumoPay/kumo-app",
    },
    {
      name: "Spectra",
      event: "Stellar Hack+ · Argentina · 2025",
      overview: en
        ? "Spectra turns a single identity check into a digital credential. Participating providers on Stellar can verify it without requesting the same documents again."
        : "Spectra emite una credencial digital tras verificar la identidad de una persona. Distintos proveedores de la red Stellar pueden validarla sin volver a solicitar los mismos documentos.",
      value: "$500",
      caption: "USD",
      award: en ? "US$500 award for technical integration." : "Premio de US$500 por integración técnica.",
      category: en ? "Technical integration" : "Integración técnica",
      note: en ? "Recognition for the Spectra team" : "Reconocimiento al equipo de Spectra",
      href: "https://github.com/Spectra-io/Spectra-V1",
    },
  ];

  return <section id="hackathons" className={styles.hacks} aria-labelledby="hack-title">
    <div className="wrap">
      <h2 id="hack-title">Hackathons<span>.</span></h2>
      <SwipeRow className={styles.tickets} label={en ? "Hackathon awards" : "Reconocimientos en hackathons"}
        labels={entries.map(item => item.name)}>
        {entries.map(item => <article className={styles.ticket} id={item.name.toLowerCase()} key={item.name}>
          <div className={styles.copy}>
            <p className="eyebrow">{item.event}</p>
            <h3>{item.name}</h3>
            <p>{item.overview}</p>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {en ? "View on GitHub" : "Ver en GitHub"}<span className="sr-only"> · {item.name}</span> <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.stub}>
            <AwardSeal value={item.value} caption={item.caption} />
            <p>
              <span className="sr-only">{item.award} </span>
              <strong aria-hidden="true">{item.category}</strong>
              {item.note}
            </p>
          </div>
        </article>)}
      </SwipeRow>
    </div>
  </section>;
}
