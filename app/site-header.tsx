"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { packagesFor } from "./localized-content";
import { quoteUrl, routes, switchLanguage } from "./language";
import { useSite } from "./site-context";
import { SocialLinks } from "./marks";

export default function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const pathname = usePathname();
  const { locale, en, quote } = useSite();
  const links = routes[locale];
  const other = en ? "es" : "en";
  const selectedPackage = packagesFor(locale).find(item => item.title === quote.service);
  const alternate = pathname === links.contact && selectedPackage
    ? quoteUrl(other, selectedPackage.id)
    : switchLanguage(pathname, locale);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setCompact((previous) => previous ? y > 36 : y > 88);
    };
    const scroll = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("scrollend", update);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("scrollend", update);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return <>
    <a className="skip" href="#contenido">{en ? "Skip to content" : "Saltar al contenido"}</a>
    <header className={`header${compact ? " header-compact" : ""}`} id="inicio">
      <div className="topbar">
        <a href={links.home} className="signature" aria-label={en ? "Nuvola Studio, home" : "Nuvola Studio, inicio"}>
          <picture>
            <source media="(max-width: 450px)" srcSet="/media/monograma-violeta.svg" />
            <img src="/media/principal-mono-positivo.svg" alt="nuvola studio — design & development" width="168" height="34" />
          </picture>
        </a>
        <nav aria-label={en ? "Main navigation" : "Navegación principal"}>
          <a href={links.projects}>{en ? "Projects" : "Proyectos"}</a>
          <a href={links.services}>{en ? "Services" : "Servicios"}</a>
          <a href={links.contact}>{en ? "Contact" : "Contacto"}</a>
        </nav>
        <a className="language-switch" href={alternate} hrefLang={other} lang={other}
          aria-label={en ? "Cambiar a español" : "Switch to English"}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9.5" /><ellipse cx="12" cy="12" rx="4.1" ry="9.5" /><path d="M2.5 12h19" />
          </svg>
          {other.toUpperCase()}
        </a>
        <div className="header-actions">
          <SocialLinks icons />
          <a className="button small header-contact" href={links.contact}>{en ? "Let’s talk" : "Hablemos"} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  </>;
}
