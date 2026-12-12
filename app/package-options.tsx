"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { packagePrice } from "./content";
import { packagesFor } from "./localized-content";
import { quoteUrl } from "./language";
import { useSite } from "./site-context";
import SwipeRow from "./swipe-row";

export default function PackageOptions() {
  const [selected, setSelected] = useState<string | null>(null);
  const panelId = useId();
  const { en, locale } = useSite();
  const packages = packagesFor(locale);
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

  return <>
    <SwipeRow className="package-grid" label={en ? "Available packages" : "Paquetes disponibles"} labels={packages.map(item => item.title)}>
      {packages.map((item) => <article key={item.id} className={`package package-${item.id}${selected === item.id ? " package-selected" : ""}`}>
        <div className="package-symbol" aria-hidden="true"><i /><i /><i /></div>
        <p className="eyebrow">{packagePrice(item.price, en)}</p>
        <h3>{item.title}</h3><p>{item.description}</p>
        <ul>{item.includes.map((include) => <li key={include}>{include}</li>)}</ul>
        <div className="package-actions">
          <Link className="button" href={quoteUrl(locale, item.id)}>{en ? "Get a quote" : "Cotizar"} <span className="sr-only">{item.title}</span><span aria-hidden="true">↗</span></Link>
          <button type="button" className="package-toggle" aria-expanded={selected === item.id} aria-controls={panelId}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(selected === item.id ? null : item.id);
            }}>
            {selected === item.id ? (en ? "Hide details" : "Ocultar detalles") : (en ? "More details" : "Más detalles")}<span className="sr-only">{en ? " for " : " de "}{item.title}</span><span aria-hidden="true">{selected === item.id ? "−" : "↗"}</span>
          </button>
        </div>
      </article>)}
    </SwipeRow>
    <section id={panelId} className={`package-details${active ? ` is-open package-details-${active.id}` : ""}`} aria-labelledby={`${panelId}-title`} inert={active ? undefined : true} aria-hidden={!active}
      onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }}>
      <div className="package-details-clip">
      {panel && <div key={panel.id} className="package-details-body">
        <div className="package-details-top"><p className="eyebrow">{en ? "Selected package" : "Paquete seleccionado"}</p><button type="button" className="button small" onClick={close} aria-label={(en ? "Close details for " : "Cerrar detalles de ") + panel.title}>{en ? "Close " : "Cerrar "}<span aria-hidden="true">×</span></button></div>
        <h3 id={`${panelId}-title`} ref={title} tabIndex={-1}>{panel.title}<span>{packagePrice(panel.price, en)}</span></h3>
        <p className="package-details-intro">{panel.description}</p>
        <div className="package-deliverables">
          <p className="eyebrow">{en ? "Deliverables" : "Entregables"}</p>
          <ul>{panel.includes.map((include) => <li key={include}>{include}</li>)}</ul>
        </div>
        <dl>{panel.details.map((detail) => <div key={detail.title}><dt>{detail.title}</dt><dd>{detail.description}</dd></div>)}</dl>
        <div className="package-details-footer"><p>{en ? "Your quote covers the deliverables, timeline and price. We agree on domain, hosting and third-party services separately." : "Definimos los entregables, el plazo y el precio en la cotización. Dominio, hospedaje y servicios externos se acuerdan por separado según el proyecto."}</p><Link className="button dark" href={quoteUrl(locale, panel.id)}>{en ? "Discuss this package" : "Conversemos de este paquete"} <span aria-hidden="true">↗</span></Link></div>
      </div>}
      </div>
    </section>
  </>;
}
