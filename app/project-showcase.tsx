"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { projects } from "./content";

export default function ProjectShowcase({ startCompact = false }: { startCompact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [compact, setCompact] = useState(startCompact);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const project = projects[index];

  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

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

  return <section className="showcase wrap" aria-label="Carrusel de proyectos" tabIndex={0} onKeyDown={handleKeys}>
    <div className="showcase-controls">
      <div className="view-switch" role="group" aria-label="Formato de la vista previa">
        <button type="button" aria-pressed={!compact} onClick={() => setCompact(false)}>Laptop</button>
        <button type="button" aria-pressed={compact} onClick={() => setCompact(true)}>Celular</button>
      </div>
      <div className="showcase-arrows">
        <button type="button" aria-label="Proyecto anterior" onClick={() => move(-1)}>←</button>
        <button type="button" aria-label="Proyecto siguiente" onClick={() => move(1)}>→</button>
      </div>
    </div>
    <div className={`showcase-stage ${project.slug} ${compact ? "is-compact" : ""}`}
      onTouchStart={(event) => {
        touchStart.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || !event.changedTouches.length) return;
        const x = event.changedTouches[0].clientX - start.x;
        const y = event.changedTouches[0].clientY - start.y;
        if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
      }}>
      <div className="showcase-orbit" aria-hidden="true" />
      <div className="device-peek peek-previous" aria-hidden="true">
        <img draggable={false} src={compact ? previous.compact : previous.cover} alt="" loading="lazy" />
      </div>
      <div className="device-peek peek-next" aria-hidden="true">
        <img draggable={false} src={compact ? next.compact : next.cover} alt="" loading="lazy" />
      </div>
      <div className="device-seat" key={`${project.slug}-${compact}`}>
        <div className="device-frame">
          <img draggable={false} src={compact ? project.compact : project.cover}
            alt={`${project.name}: ${compact ? project.compactLabel : "portada en marco de laptop"}`} />
        </div>
      </div>
    </div>
    <div className="showcase-caption">
      <div aria-live="polite" aria-atomic="true">
        <p className="eyebrow">{index + 1} / {projects.length} · {project.kind}</p>
        <h2>{project.name}</h2>
        <p>{compact ? project.compactLabel : project.description}</p>
      </div>
      <Link className="button dark" href={`/proyectos/${project.slug}/`}>Ver el caso <span className="sr-only">{project.name}</span><span aria-hidden="true">↗</span></Link>
    </div>
    <div className="showcase-index" role="group" aria-label="Elegir proyecto">
      {projects.map(({ slug, name }, item) => <button key={slug} type="button" aria-pressed={index === item} onClick={() => setIndex(item)}>{name}</button>)}
    </div>
  </section>;
}
