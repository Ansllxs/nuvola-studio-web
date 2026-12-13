"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { routes, type Locale } from "./language";
import { projectsFor } from "./localized-content";
import styles from "./profile-highlights.module.css";

const interval = 6500;

function AwardMark({ text }: { text: string }) {
  return <div className={styles.medal} aria-hidden="true">
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor">
      {Array.from({ length: 40 }, (_, i) =>
        <path key={i} transform={`rotate(${9 * i} 150 150)`} strokeWidth="5" d="M150 6 139 37" />)}
      <circle cx="150" cy="150" r="105" strokeWidth="2" />
      {[83, 217].map(y => <path key={y} transform={`translate(150 ${y})`} strokeWidth="3"
        d="M-14 0h28M0-14v28M-10-10l20 20M10-10l-20 20" />)}
    </svg>
    <strong>{text}</strong>
  </div>;
}

export default function ProfileHighlights({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const projects = projectsFor(locale);
  const awards = [
    {
      name: "Kumo",
      event: "Dev3pack Hackathon · 2026",
      result: en ? "2nd place" : "2.º lugar",
      summary: en
        ? "We placed second in the Solana Mobile Track. Our team was also selected for the accelerator program."
        : "Con Kumo obtuvimos el segundo lugar en la categoría Solana Mobile. También seleccionaron a nuestro equipo para el programa de aceleración.",
    },
    {
      name: "Spectra",
      event: "Stellar Hack+ · Argentina · Nov 2025",
      result: "US$500",
      summary: en
        ? "I designed and built the interface for reusing identity verification across providers on Stellar. Our team won a US$500 prize."
        : "Diseñé y desarrollé la interfaz para que una persona pudiera reutilizar su verificación de identidad con distintos proveedores de la red Stellar. Nuestro equipo ganó un premio de US$500.",
    },
  ];
  const work: Record<string, string> = {
    bioenergy: en
      ? "I designed the site around real solar installations. Visitors can explore each system, see where it was installed and request an assessment for their own property."
      : "Diseñé el sitio alrededor de las instalaciones solares de Bioenergy. Podés explorar los sistemas, ver dónde se instalaron y pedir una evaluación para tu propiedad.",
    coeli: en
      ? "I built a booking flow for the barbershop. Clients can choose a service, check the price and pick a time with their barber from their phone."
      : "Desarrollé el sistema de reservas de la barbería. Desde el celular podés elegir un servicio, revisar el precio y buscar un horario con tu barbero.",
    morpho: en
      ? "I designed a tour catalog for travelers visiting La Fortuna. They can filter by activity, compare outings and reach out to Morpho to book."
      : "Diseñé un catálogo de tours para quienes visitan La Fortuna. Podés filtrar por actividad, comparar excursiones y contactar a Morpho para reservar.",
  };
  const [showAwards, setShowAwards] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [reading, setReading] = useState(false);
  const [touching, setTouching] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const items = showAwards ? awards : projects;
  const count = items.length;
  const playing = visible && !paused && !reduced && !reading && !touching;
  const label = showAwards ? (en ? "Hackathon awards" : "Premios de hackathons") : (en ? "Web projects" : "Proyectos web");

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .25;
      syncVisibility();
    }, { threshold: .25 });
    if (carousel.current) observer.observe(carousel.current);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((index + 1) % count);
    }, interval);
    return () => window.clearTimeout(timer);
  }, [playing, count, index]);

  function choose(awards: boolean) {
    if (awards === showAwards) return;
    setDirection(awards ? 1 : -1);
    setIndex(0);
    setShowAwards(awards);
    setReading(false);
  }

  function step(delta: number) {
    setDirection(delta);
    setIndex(current => (current + delta + count) % count);
    setReading(false);
  }

  return <div ref={carousel} className={styles.carousel} role="region" aria-label={label}
    aria-roledescription={en ? "carousel" : "carrusel"} tabIndex={0}
    style={{ "--direction": direction, "--interval": interval + "ms" } as CSSProperties}
    onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      if (event.target instanceof HTMLAnchorElement) carousel.current?.focus({ preventScroll: true });
      step(event.key === "ArrowLeft" ? -1 : 1);
    }}>
    <div className={styles.switcher} role="group" aria-label={en ? "Show" : "Mostrar"}>
      <button type="button" aria-pressed={!showAwards} onClick={() => choose(false)}>{en ? "Projects" : "Proyectos"}</button>
      <button type="button" aria-pressed={showAwards} onClick={() => choose(true)}>{en ? "Hackathon awards" : "Premios de hackathons"}</button>
    </div>
    <div className={styles.stage}
      onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        setTouching(true);
      }}
      onTouchCancel={() => { start.current = null; setTouching(false); }}
      onTouchEnd={event => {
        setTouching(false);
        const from = start.current;
        start.current = null;
        if (!from || !event.changedTouches.length) return;
        const dx = event.changedTouches[0].clientX - from.x;
        const dy = event.changedTouches[0].clientY - from.y;
        if (Math.abs(dx) > 42 && Math.abs(dx) > 1.4 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }}>
      {items.map((item, i) => {
        const project = "slug" in item ? item : null;
        const current = i === index;
        return <article className={styles.slide} key={item.name} inert={!current} data-active={current}
          data-theme={project?.slug ?? item.name} aria-label={item.name}>
          <div className={styles.copy}>
            {"event" in item && <p className="eyebrow">{item.event}</p>}
            <h3>{item.name}</h3>
            <p>{"summary" in item ? item.summary : work[item.slug] ?? item.description}</p>
            {project && <a className="button lime" href={routes[locale].projects + project.slug + "/"}
              onFocus={() => setReading(true)} onBlur={() => setReading(false)}
              onMouseEnter={() => setReading(true)} onMouseLeave={event => setReading(event.currentTarget.matches(":focus"))}>
              {en ? "View case study" : "Ver el caso"} <span aria-hidden="true">↗</span>
            </a>}
          </div>
          <div className={styles.visual}>
            {"result" in item ? <AwardMark text={item.result} /> : <div className={styles.devices}>
              <img className={styles.desktop} src={item.preview} {...item.previewSize} alt={en ? "Desktop view" : "Vista de escritorio"} loading="lazy" draggable={false} />
              <img className={styles.phone} src={item.compact} alt={item.compactLabel} loading="lazy" draggable={false} />
            </div>}
          </div>
        </article>;
      })}
    </div>
    <div className={styles.controls}>
      <button type="button" onClick={() => step(-1)} aria-label={en ? "Previous" : "Anterior"}>←</button>
      <span className={styles.counter} aria-live={playing ? "off" : "polite"} aria-atomic="true">
        <span className="sr-only">{items[index].name} </span>0{index + 1} / 0{count}
      </span>
      <button type="button" onClick={() => step(1)} aria-label={en ? "Next" : "Siguiente"}>→</button>
      {!reduced && <button type="button" className={styles.play} onClick={() => setPaused(!paused)}
        aria-label={en ? (paused ? "Resume slideshow" : "Pause slideshow") : (paused ? "Reanudar carrusel" : "Pausar carrusel")}>
        <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
          <path d={paused ? "M6 4 20 12 6 20Z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
        </svg>
      </button>}
      {playing && <span className={styles.progress} aria-hidden="true" key={items[index].name} />}
    </div>
  </div>;
}
