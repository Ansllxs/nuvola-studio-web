"use client";

import { useLayoutEffect, useState } from "react";
import { routes, type Locale } from "./language";
import styles from "./missing-page.module.css";

const four = "M110 0H180V145H212V199H180V248H116V199H0V150ZM116 78L65 145H116Z";

function Illustration() {
  return (
    <svg className={styles.poster} viewBox="0 0 820 350" aria-hidden="true">
      <g fill="var(--cream)" fillRule="evenodd">
        <path d={four} transform="translate(47 49) rotate(-7 106 124)" />
        <path d={four} transform="translate(555 49) rotate(7 106 124)" />
      </g>
      <g transform="translate(410 174) rotate(-24)">
        <ellipse rx="185" ry="55" fill="none" stroke="var(--pink)" strokeWidth="3" />
        <circle r="130" fill="var(--lime)" />
        <circle r="68" fill="var(--violet)" />
        <path d="M-185 0 A185 55 0 0 0 185 0" fill="none" stroke="var(--pink)" strokeWidth="3" />
        <circle cx="-169" cy="22" r="15" fill="var(--orange)" />
      </g>
      <g transform="translate(410 174)">
        <path className={styles.star} d="M-43 0H43M0-43V43M-30.4-30.4L30.4 30.4M-30.4 30.4L30.4-30.4"
          fill="none" stroke="var(--pink)" strokeWidth="8" />
      </g>
      <g transform="translate(479 228) rotate(-6)">
        <g className={styles.cursor}>
          <path d="M0 0L76 40L43 49L30 81Z" fill="var(--ink)" transform="translate(4 5)" />
          <path d="M0 0L76 40L43 49L30 81Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
        </g>
      </g>
      <path d="M61 58V20M42 39H80M762 270V298M748 284H776" stroke="var(--lime)" strokeWidth="5" />
    </svg>
  );
}

export default function MissingPage({ initialLocale }: { initialLocale?: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale ?? "es");
  const en = locale === "en";
  const links = routes[locale];

  useLayoutEffect(() => {
    if (!initialLocale && window.location.pathname.split("/")[1] === "en") setLocale("en");
  }, [initialLocale]);

  useLayoutEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = en ? "en" : "es-CR";
    return () => { document.documentElement.lang = previous; };
  }, [en]);

  return (
    <div className={styles.page}>
      <title>{en ? "404 · Page not found — Nuvola Studio" : "404 · Página no encontrada — Nuvola Studio"}</title>
      <header className={styles.header}>
        <a href={links.home} aria-label={en ? "Nuvola Studio, home" : "Nuvola Studio, inicio"}>
          <img src="/media/principal-mono-positivo.svg" alt="nuvola studio — design & development" width="168" height="34" />
        </a>
        <button type="button" className="language-switch" onClick={() => setLocale(en ? "es" : "en")}
          lang={en ? "es" : "en"} aria-label={en ? "Cambiar a español" : "Switch to English"}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4.1" ry="9.5" /><path d="M2.5 12h19" />
          </svg>
          {en ? "ES" : "EN"}
        </button>
      </header>
      <main className={styles.content}>
        <Illustration />
        <h1>
          <span className="sr-only">{en ? "404. Page not found. " : "404. Página no encontrada. "}</span>
          {en ? "This page slipped out of frame." : "Esta página se salió del marco."}
        </h1>
        <p>{en ? "The link may have changed or the page may be gone." : "Puede que el enlace haya cambiado o que la página ya no exista."}</p>
        <div className={styles.actions}>
          <a className="button lime" href={links.home}>
            <span aria-hidden="true">←</span>{en ? "Back to home" : "Volver al inicio"}
          </a>
          <a href={links.projects}>{en ? "Explore projects" : "Ver proyectos"} <span aria-hidden="true">↗</span></a>
        </div>
      </main>
    </div>
  );
}
