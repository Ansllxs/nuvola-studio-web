"use client";

import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [compact, setCompact] = useState(false);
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
  }, []);

  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className={`header${compact ? " header-compact" : ""}`} id="inicio">
      <div className="topbar">
        <a href="/" className="signature" aria-label="Nuvola Studio, inicio">
          <img src="/media/principal-mono-positivo.svg" alt="nuvola studio — design & development" width="168" height="34" />
        </a>
        <nav aria-label="Navegación principal">
          <a href="/proyectos/">Proyectos</a><a href="/servicios/">Servicios</a><a href="/contacto/">Contacto</a>
        </nav>
        <div className="header-actions">
          <a className="button small header-contact" href="/contacto/">Hablemos <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </header>
  </>;
}
