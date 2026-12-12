"use client";

import { useEffect, useRef, useState } from "react";
import { toolkit } from "./content";

import { useSite } from "./site-context";

const roles = ["Design and prototyping", "Development", "Planning and documentation", "Editing and visual assets"];

export default function Toolkit() {
  const { en } = useSite();
  const section = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (section.current) observer.observe(section.current);
    const visibility = () => setHidden(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", visibility); };
  }, []);

  return <section ref={section} className="toolkit" aria-labelledby="toolkit-title" data-playing={!paused && visible && !hidden}>
    <div className="wrap">
      <div className="toolkit-heading">
        <h2 id="toolkit-title" className="eyebrow">{en ? "Tools I use" : "Herramientas con las que trabajo"}</h2>
        <button className="toolkit-pause" type="button" onClick={() => setPaused(!paused)} aria-label={en ? (paused ? "Resume logo animation" : "Pause logo animation") : paused ? "Reanudar movimiento de logos" : "Pausar movimiento de logos"}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span></button>
      </div>
      <ul>{toolkit.map(([tool, role], index) => <li key={tool}>
        <img className={`tool-${tool.toLowerCase()}`} src={`/media/tools/${tool.toLowerCase()}.svg`} alt={tool} width={240} height={80} loading="lazy" />
        <span className="sr-only">{en ? roles[index] : role}</span>
      </li>)}</ul>
    </div>
  </section>;
}
