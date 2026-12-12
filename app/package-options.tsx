"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { packagePrice, packages } from "./content";

export default function PackageOptions() {
  const [selected, setSelected] = useState<string | null>(null);
  const panelId = useId();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const active = packages.find((item) => item.id === selected);
  const [shown, setShown] = useState(active);
  if (active && active !== shown) setShown(active);
  const panel = shown;

  useEffect(() => {
    if (!selected) return;
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [selected]);

  function close() {
    setSelected(null);
    trigger.current?.focus();
  }

  function showPackage(index: number) {
    const container = track.current;
    const card = container?.children[index] as HTMLElement | undefined;
    if (!container || !card) return;
    container.scrollTo({ left: card.offsetLeft - (container.children[0] as HTMLElement).offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return <>
    <div className="package-navigation" aria-label="Navegación de paquetes">
      <span>Deslizá para explorar</span>
      <div>{packages.map((item, index) => <button key={item.id} type="button" aria-label={`Mostrar ${item.title}`} aria-pressed={current === index} onClick={() => showPackage(index)}><span /></button>)}</div>
    </div>
    <div className="package-grid" ref={track} role="region" aria-label="Paquetes disponibles" tabIndex={0}
      onScroll={() => {
        const container = track.current;
        if (!container) return;
        const origin = (container.children[0] as HTMLElement).offsetLeft;
        let closest = 0;
        Array.from(container.children).forEach((child, index) => {
          if (Math.abs((child as HTMLElement).offsetLeft - origin - container.scrollLeft) < Math.abs((container.children[closest] as HTMLElement).offsetLeft - origin - container.scrollLeft)) closest = index;
        });
        setCurrent(closest);
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        showPackage(Math.max(0, Math.min(packages.length - 1, current + (event.key === "ArrowRight" ? 1 : -1))));
      }}>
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
    <section id={panelId} className={`package-details${active ? ` is-open package-details-${active.id}` : ""}`} aria-labelledby={`${panelId}-title`} inert={active ? undefined : true} aria-hidden={!active}
      onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }}>
      <div className="package-details-clip">
      {panel && <div key={panel.id} className="package-details-body">
        <div className="package-details-top"><p className="eyebrow">Paquete seleccionado</p><button type="button" className="button small" onClick={close} aria-label={`Cerrar detalles de ${panel.title}`}>Cerrar <span aria-hidden="true">×</span></button></div>
        <h3 id={`${panelId}-title`} ref={title} tabIndex={-1}>{panel.title}<span>{packagePrice(panel.price)}</span></h3>
        <p className="package-details-intro">{panel.description}</p>
        <div className="package-deliverables">
          <p className="eyebrow">Entregables</p>
          <ul>{panel.includes.map((include) => <li key={include}>{include}</li>)}</ul>
        </div>
        <dl>{panel.details.map((detail) => <div key={detail.title}><dt>{detail.title}</dt><dd>{detail.description}</dd></div>)}</dl>
        <div className="package-details-footer"><p>Definimos los entregables, el plazo y el precio en la cotización. Dominio, hospedaje y servicios externos se acuerdan por separado según el proyecto.</p><Link className="button dark" href={`/contacto/?paquete=${panel.id}`}>Conversemos de este paquete <span aria-hidden="true">↗</span></Link></div>
      </div>}
      </div>
    </section>
  </>;
}
