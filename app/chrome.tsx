import SiteMenu from "./site-menu";
import { studio } from "./content";

export function Header() {
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className="header" id="inicio">
      <div className="wrap topbar">
        <a href="/" className="signature" aria-label="Nuvola Studio, inicio">
          <img src="/media/principal-mono-positivo.svg" alt="nuvola studio — design & development" width="168" height="34" />
        </a>
        <nav aria-label="Navegación principal">
          <a href="/proyectos/">Proyectos</a><a href="/servicios/">Servicios</a><a href="/contacto/">Contacto</a>
        </nav>
        <div className="header-actions">
          <a className="button small header-contact" href="/contacto/">Hablemos <span aria-hidden="true">↗</span></a>
          <SiteMenu />
        </div>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="footer"><div className="wrap foot">
    <span>© {new Date().getFullYear()} Nuvola Studio</span>
    <span>Good design. Better code.</span>
    <a href={`https://www.instagram.com/${studio.instagram}/`}>Instagram <span aria-hidden="true">↗</span></a>
  </div></footer>;
}
