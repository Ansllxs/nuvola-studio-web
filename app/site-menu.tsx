"use client";

import { useRef, useState, type MouseEvent } from "react";

const sections = [
  ["/", "Inicio"],
  ["/proyectos/", "Proyectos"],
  ["/proyectos/compacta/", "Vista compacta"],
  ["/servicios/", "Servicios"],
  ["/servicios/#paquetes", "Paquetes"],
  ["/#estudio", "El estudio"],
  ["/contacto/", "Contacto"],
];

export default function SiteMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    dialog.current?.close();
    const destination = new URL(href, window.location.origin);
    if (destination.pathname === window.location.pathname && destination.hash) {
      document.getElementById(destination.hash.slice(1))?.focus({ preventScroll: true });
    }
  }

  return <>
    <button className="button small menu-trigger" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded={open}
      onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
      Menú <span className="menu-icon" aria-hidden="true" />
    </button>
    <dialog ref={dialog} id="site-menu" className="site-menu" aria-labelledby="menu-title" onClose={() => setOpen(false)}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="menu-panel">
        <div className="menu-head">
          <h2 className="eyebrow" id="menu-title">Explorá Nuvola Studio</h2>
          <button type="button" className="button small" autoFocus onClick={() => dialog.current?.close()}>Cerrar <span aria-hidden="true">×</span></button>
        </div>
        <nav aria-label="Explorar el sitio">
          <ul>
            {sections.map(([href, title], index) => <li key={href}>
              <a href={href} onClick={(event) => follow(event, href)}>
                <span className="menu-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {title}<span className="menu-arrow" aria-hidden="true">↗</span>
              </a>
            </li>)}
          </ul>
        </nav>
        <p className="eyebrow">Good design. Better code.</p>
      </div>
    </dialog>
  </>;
}
