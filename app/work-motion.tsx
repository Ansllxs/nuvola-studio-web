"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects } from "./content";
import { FLIP_EASE, FLIP_MS, prefersReducedMotion, sharedShift, viewportInset } from "./motion";

const phoneOf = (slug: string) => slug === "coeli" ? { width: 441, height: 871 } : { width: 390, height: 844 };

export default function WorkMotion() {
  const [hot, setHot] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [swap, setSwap] = useState(false);
  const [session, setSession] = useState(0);
  const origin = useRef<DOMRect | null>(null);
  const shots = useRef<Record<string, HTMLElement | null>>({});
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const flight = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leaving = useRef<Animation[]>([]);
  const returnFocus = useRef<string | null>(null);
  const project = projects.find((item) => item.slug === open) ?? null;
  const tone = open ?? hot;

  function restoreShots() {
    for (const node of Object.values(shots.current)) if (node) node.style.visibility = "";
  }

  function cancelFlight() {
    leaving.current.forEach((animation) => animation.cancel());
    leaving.current = [];
  }

  function openProject(slug: string) {
    const shot = shots.current[slug];
    const row = shot?.closest(".motion-row");
    if (!shot || !row) return;
    cancelFlight();
    restoreShots();
    origin.current = shot.getBoundingClientRect();
    shot.style.visibility = "hidden";
    setSwap(false);
    setSession((value) => value + 1);
    setOpen(slug);
  }

  function step(direction: number) {
    if (!open) return;
    const index = projects.findIndex((item) => item.slug === open);
    const next = projects[(index + direction + projects.length) % projects.length];
    restoreShots();
    setSwap(true);
    setOpen(next.slug);
  }

  function close() {
    const slug = open;
    const shot = slug ? shots.current[slug] : null;
    const frame = flight.current;
    const cover = veil.current;
    const finish = () => {
      restoreShots();
      if (slug) returnFocus.current = slug;
      setOpen(null);
      setSwap(false);
      origin.current = null;
    };
    if (!shot || !frame || prefersReducedMotion()) {
      finish();
      return;
    }
    stage.current?.classList.add("is-leaving");
    shot.style.visibility = "hidden";
    const back = shot.getBoundingClientRect();
    const laid = frame.getBoundingClientRect();
    const row = shot.closest(".motion-row")?.getBoundingClientRect() ?? back;
    frame.style.transformOrigin = "0 0";
    const image = frame.animate([
      { transform: "none", clipPath: "inset(0)" },
      { transform: sharedShift(back, laid), clipPath: "inset(8% 6% 12% 6%)" },
    ], { duration: 720, easing: "cubic-bezier(.7, 0, .3, 1)", fill: "forwards" });
    const field = cover?.animate([
      { clipPath: "inset(0)" },
      { clipPath: viewportInset(row) },
    ], { duration: 680, easing: "cubic-bezier(.7, 0, .3, 1)", fill: "forwards" });
    leaving.current = field ? [image, field] : [image];
    image.finished.then(finish).catch(() => undefined);
  }

  useLayoutEffect(() => {
    const frame = flight.current;
    const cover = veil.current;
    const from = origin.current;
    if (!open || !frame || !from || swap) return;
    const laid = frame.getBoundingClientRect();
    if (!laid.width || prefersReducedMotion()) return;
    const shift = sharedShift(from, laid);
    const row = shots.current[open]?.closest(".motion-row")?.getBoundingClientRect() ?? from;
    frame.style.transformOrigin = "0 0";
    frame.style.transform = shift;
    if (cover) cover.style.clipPath = viewportInset(row);
    frame.animate([
      { transform: shift, clipPath: "inset(8% 6% 12% 6%)" },
      { transform: "none", clipPath: "inset(0)" },
    ], { duration: FLIP_MS, easing: FLIP_EASE, fill: "both" });
    cover?.animate([
      { clipPath: viewportInset(row) },
      { clipPath: "inset(0)" },
    ], { duration: 760, easing: "cubic-bezier(.77, 0, .18, 1)", fill: "both" });
  }, [session, open, swap]);

  useEffect(() => {
    if (open) return;
    const slug = returnFocus.current;
    if (!slug) return;
    returnFocus.current = null;
    triggers.current[slug]?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const focus = window.requestAnimationFrame(() => stage.current?.querySelector<HTMLElement>(".motion-back")?.focus());
    return () => {
      document.documentElement.style.overflow = previous;
      window.cancelAnimationFrame(focus);
      cancelFlight();
      restoreShots();
    };
  }, [open]);

  function trap(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
    if (event.key !== "Tab" || !stage.current) return;
    const items = [...stage.current.querySelectorAll<HTMLElement>("a, button")];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return <section className="motion-work" data-tone={tone ?? undefined} aria-labelledby="motion-title">
    <div className="wrap motion-head">
      <p className="eyebrow">Selected work</p>
      <h2 id="motion-title">Work in motion.</h2>
      <svg className="motion-mark" viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4 L46.5 33.5 L76 40 L46.5 46.5 L40 76 L33.5 46.5 L4 40 L33.5 33.5 Z" /></svg>
    </div>
    <ol className="wrap motion-list" inert={open ? true : undefined}>
      {projects.map((item, index) => <li key={item.slug} className={`motion-row${hot === item.slug ? " is-hot" : ""}`} data-tone={item.slug}
        onMouseEnter={() => setHot(item.slug)} onMouseLeave={() => setHot((current) => current === item.slug ? null : current)}>
        <button type="button" className="motion-open" ref={(node) => { triggers.current[item.slug] = node; }}
          aria-expanded={open === item.slug} aria-controls={open === item.slug ? "motion-case" : undefined}
          onFocus={() => setHot(item.slug)} onBlur={() => setHot((current) => current === item.slug ? null : current)}
          onClick={() => openProject(item.slug)}>
          <span className="motion-num">0{index + 1}</span>
          <span className="motion-id">
            <span className="motion-name">{item.name}</span>
            <span className="motion-kind">{item.kind}</span>
          </span>
          <span className="motion-shot" data-shot={item.slug} ref={(node) => { shots.current[item.slug] = node; }}>
            <img src={item.preview ?? item.cover} alt="" width={1440} height={900} />
          </span>
        </button>
      </li>)}
    </ol>
    {project && <div id="motion-case" className={`motion-stage${swap ? " is-swapping" : ""}`} role="dialog" aria-modal="true" aria-labelledby="motion-case-title" ref={stage} onKeyDown={trap} data-tone={project.slug}>
      <div className="motion-veil" ref={veil} data-tone={project.slug}>
      <div className="motion-case">
        <div className="motion-copy">
          <div className="motion-toolbar">
            <button type="button" className="motion-back" onClick={close}>Volver al portafolio</button>
            <button type="button" onClick={() => step(1)}>Siguiente <span aria-hidden="true">→</span></button>
          </div>
          <p className="motion-count">0{projects.findIndex((item) => item.slug === project.slug) + 1} / 0{projects.length}</p>
          <h2 id="motion-case-title" key={project.slug}>{project.name.split(" ").map((word) => <span key={word}><b>{word}</b></span>)}</h2>
          <p className="eyebrow">{project.kind}</p>
          <p>{project.description}</p>
          <Link className="button dark" href={`/proyectos/${project.slug}/`}>Ver el caso <span className="sr-only">{project.name}</span><span aria-hidden="true">↗</span></Link>
        </div>
        <div className="motion-devices">
          <div className="device-pair">
            <div className="motion-flight" ref={flight}>
              <div className="device-frame device-laptop">
                <img key={project.slug} src={project.preview ?? project.cover} alt={`${project.name}: vista de escritorio`} width={1440} height={900} />
              </div>
            </div>
            <div className={`device-frame device-phone seat-${project.slug}`}>
              <img src={project.compact} alt={`${project.name}: ${project.compactLabel}`} width={phoneOf(project.slug).width} height={phoneOf(project.slug).height} />
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>}
  </section>;
}
