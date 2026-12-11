"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { packagePrice, packages } from "./content";

export default function PackageOptions() {
  const [selected, setSelected] = useState<string | null>(null);
  const panelId = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const active = packages.find((item) => item.id === selected);

  useEffect(() => {
    if (!selected) return;
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [selected]);

  function close() {
    setSelected(null);
    trigger.current?.focus();
  }

  return <>
    <div className="package-grid">
      {packages.map((item) => <article key={item.id} className={`package package-${item.id}${selected === item.id ? " package-selected" : ""}`}>
        <div className="package-symbol" aria-hidden="true"><i /><i /><i /></div>
        <p className="eyebrow">{packagePrice(item.price)}</p>
        <h3>{item.title}</h3><p>{item.description}</p>
        <ul>{item.includes.map((include) => <li key={include}>{include}</li>)}</ul>
        <div className="package-actions">
          <Link className="button" href={`/contacto/?paquete=${item.id}`}>Cotizar <span className="sr-only">{item.title}</span><span aria-hidden="true">↗</span></Link>
          <button type="button" className="package-toggle" aria-expanded={selected === item.id} aria-controls={panelId}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(selected === item.id ? null : item.id);
            }}>
            {selected === item.id ? "Ocultar detalles" : "Más detalles"}<span className="sr-only"> de {item.title}</span><span aria-hidden="true">{selected === item.id ? "−" : "↗"}</span>
          </button>
        </div>
      </article>)}
    </div>
    <section id={panelId} className={`package-details${active ? ` package-details-${active.id}` : ""}`} hidden={!active} aria-labelledby={`${panelId}-title`}
      onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }}>
      {active && <>
        <div className="package-details-top"><p className="eyebrow">Paquete seleccionado</p><button type="button" className="button small" onClick={close} aria-label={`Cerrar detalles de ${active.title}`}>Cerrar <span aria-hidden="true">×</span></button></div>
        <h3 id={`${panelId}-title`} ref={title} tabIndex={-1}>{active.title}<span>{packagePrice(active.price)}</span></h3>
        <p className="package-details-intro">{active.description}</p>
        <div className="package-deliverables">
          <p className="eyebrow">Entregables</p>
          <ul>{active.includes.map((include) => <li key={include}>{include}</li>)}</ul>
        </div>
        <dl>{active.details.map((detail) => <div key={detail.title}><dt>{detail.title}</dt><dd>{detail.description}</dd></div>)}</dl>
        <div className="package-details-footer"><p>Definimos los entregables, el plazo y el precio en la cotización. Dominio, hospedaje y servicios externos se acuerdan por separado según el proyecto.</p><Link className="button dark" href={`/contacto/?paquete=${active.id}`}>Conversemos de este paquete <span aria-hidden="true">↗</span></Link></div>
      </>}
    </section>
  </>;
}
