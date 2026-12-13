"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { routes, type Locale } from "./language";
import { projectsFor } from "./localized-content";
import styles from "./profile-highlights.module.css";

const interval = 6500;

export default function ProfileHighlights({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const items = projectsFor(locale);
  const work: Record<string, string> = {
    bioenergy: en
      ? "Bioenergy’s solar portfolio lets homeowners and businesses compare installations and request an assessment for their property."
      : "El portafolio de Bioenergy permite comparar instalaciones solares y solicitar una evaluación para una vivienda o un negocio.",
    coeli: en
      ? "Clients can check prices, choose a barber and confirm an appointment from their phone in a single booking flow."
      : "El sistema de reservas de Coeli permite consultar precios, elegir al barbero y confirmar una cita desde el celular.",
    morpho: en
      ? "Travelers can browse tours in La Fortuna by activity, compare itineraries and contact Morpho to book an excursion."
      : "El catálogo de Morpho reúne excursiones en La Fortuna. Los viajeros pueden filtrar por actividad, comparar itinerarios y contactar a la agencia para reservar.",
  };
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [reading, setReading] = useState(false);
  const [touching, setTouching] = useState(false);
  const carousel = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const count = items.length;
  const playing = visible && !paused && !reduced && !reading && !touching;
  const label = en ? "Web projects" : "Proyectos web";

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
        const current = i === index;
        return <article className={styles.slide} key={item.name} inert={!current} data-active={current}
          data-theme={item.slug} aria-label={item.name}>
          <div className={styles.copy}>
            <h3>{item.name}</h3>
            <p>{work[item.slug] ?? item.description}</p>
            <a className="button dark" href={routes[locale].projects + item.slug + "/"}
              onFocus={() => setReading(true)} onBlur={() => setReading(false)}
              onMouseEnter={() => setReading(true)} onMouseLeave={event => setReading(event.currentTarget.matches(":focus"))}>
              {en ? "View case study" : "Ver el caso"} <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className={styles.visual}>
            <div className={styles.devices}>
              <img className={styles.desktop} src={item.preview} {...item.previewSize} alt={en ? "Desktop view" : "Vista de escritorio"} loading="lazy" draggable={false} />
              <img className={styles.phone} src={item.compact} alt={item.compactLabel} loading="lazy" draggable={false} />
            </div>
          </div>
        </article>;
      })}
    </div>
  </div>;
}
