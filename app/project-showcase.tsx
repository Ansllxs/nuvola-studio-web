"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { projects } from "./content";

const INTERVAL = 3000;

export default function ProjectShowcase({ startCompact = false }: { startCompact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [compact, setCompact] = useState(startCompact);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const pointerDown = useRef(false);
  const lastPosition = useRef<Record<string, string>>({});
  const project = projects[index];
  const playing = !paused && !reduced && visible && pageVisible && !interacting;
  const seats = projects.map((item, itemIndex) => {
    const offset = (itemIndex - index + projects.length) % projects.length;
    const position = offset === 0 ? "current" : offset === 1 ? "next" : "previous";
    const quiet = lastPosition.current[item.slug] === "previous" && position === "next";
    return { item, itemIndex, offset, position, quiet };
  });
  useEffect(() => {
    lastPosition.current = Object.fromEntries(seats.map((seat) => [seat.item.slug, seat.position]));
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(media.matches);
    const visibility = () => setPageVisible(!document.hidden);
    preference();
    visibility();
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.28 });
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      // A modal can cover a visible carousel without changing its intersection.
      if (!document.querySelector("dialog[open]")) setIndex((current) => (current + 1) % projects.length);
    }, INTERVAL);
    return () => window.clearInterval(timer);
  }, [playing, index, compact]);

  function move(direction: number) {
    setIndex((current) => (current + direction + projects.length) % projects.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.target instanceof HTMLElement && event.target.closest("button, a")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return <section ref={section} className={`showcase wrap${playing ? " is-playing" : ""}`} style={{ "--beat": `${INTERVAL}ms` } as CSSProperties} aria-label="Carrusel de proyectos" aria-roledescription="carrusel" tabIndex={0}
    onKeyDown={handleKeys}
    onPointerDown={() => { pointerDown.current = true; }}
    onPointerUp={() => { pointerDown.current = false; setInteracting(false); }}
    onPointerCancel={() => { pointerDown.current = false; setInteracting(false); }}
    onFocusCapture={(event) => {
      if (pointerDown.current) return;
      setInteracting(event.target instanceof Element && event.target.matches(":focus-visible"));
    }}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
    <div className="showcase-controls">
      <div className="view-switch" role="group" aria-label="Formato de la vista previa">
        <button type="button" aria-pressed={!compact} onClick={() => setCompact(false)}>Laptop</button>
        <button type="button" aria-pressed={compact} onClick={() => setCompact(true)}>Celular</button>
      </div>
      <div className="showcase-arrows">
        <button type="button" className="showcase-play" disabled={reduced} data-state={paused || reduced ? "paused" : "playing"} aria-pressed={paused} aria-label={paused ? "Reanudar carrusel automático" : "Pausar carrusel automático"}
          onClick={() => { setPaused(!paused); setInteracting(false); }}>
          <span className="play-mark" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Proyecto siguiente" onClick={() => move(1)}>→</button>
      </div>
    </div>
    <div className={`showcase-stage ${project.slug} ${compact ? "is-compact" : ""}`}
      onTouchStart={(event) => {
        setInteracting(true);
        touchStart.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
      }}
      onTouchCancel={() => { touchStart.current = null; setInteracting(false); }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        setInteracting(false);
        if (!start || !event.changedTouches.length) return;
        const x = event.changedTouches[0].clientX - start.x;
        const y = event.changedTouches[0].clientY - start.y;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
      }}>
      {seats.map(({ item, itemIndex, offset, position, quiet }) => {
        const screen = item.slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };
        return <div key={item.slug} className={`device-seat seat-${item.slug} device-${position}${quiet ? " device-quiet" : ""}`} aria-hidden={offset !== 0}
          role="group" aria-roledescription="diapositiva" aria-label={`${itemIndex + 1} de ${projects.length}: ${item.name}`}>
          <div className="device-frame">
            <img draggable={false} src={compact ? item.compact : (item.preview ?? item.cover)}
              alt={offset === 0 ? `${item.name}: ${compact ? item.compactLabel : "vista de escritorio"}` : ""}
              width={compact ? screen.width : 1440} height={compact ? screen.height : 900} decoding="async" />
          </div>
        </div>;
      })}
    </div>
    <div className="showcase-caption">
      <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
        <p className="eyebrow">0{index + 1} / 0{projects.length} · {project.kind}</p>
        <h2>{project.name}</h2>
        <p>{compact ? project.compactLabel : project.description}</p>
      </div>
      <Link className="button dark" href={`/proyectos/${project.slug}/`}>Ver el caso <span className="sr-only">{project.name}</span><span aria-hidden="true">↗</span></Link>
    </div>
    <div className="showcase-progress" role="group" aria-label="Elegir proyecto">
      {projects.map(({ slug, name }, item) => <button key={slug} type="button" aria-pressed={index === item} aria-label={name} onClick={() => setIndex(item)}><span className="progress-track"><span className="progress-fill" /></span></button>)}
    </div>
  </section>;
}
