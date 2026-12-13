"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "./language";
import styles from "./profile.module.css";

type Entry = { year: string; date: string; title: string; detail: string; note?: string };

export default function ProfileHistory({ locale, entries }: { locale: Locale; entries: Entry[] }) {
  const en = locale === "en";
  const heading = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const index = heading.current;
    const timeline = list.current;
    if (!index || !timeline) return;
    let frame = 0;
    const rows = Array.from(timeline.querySelectorAll("article"));
    const stacked = window.matchMedia("(max-width: 800px)");
    // On phones the reading area starts below the sticky heading. On desktop
    // use the middle of the heading and dial, beside the visible rows.
    const sync = () => {
      frame = 0;
      const sticky = index.getBoundingClientRect();
      const line = stacked.matches
        ? sticky.bottom + Math.min(window.innerHeight * .12, 96)
        : sticky.top + sticky.height / 2;
      let active = 0;
      for (let i = 1; i < rows.length; i++) {
        if (rows[i].getBoundingClientRect().top <= line) active = i;
      }
      setCurrent(active);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
    const observer = new ResizeObserver(schedule);
    observer.observe(timeline);
    observer.observe(index);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    sync();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [entries.length]);

  return <section className={styles.history} aria-labelledby="profile-history">
    <div className={`wrap ${styles.historyGrid}`}>
      <div ref={heading} className={styles.index}>
        <h2 id="profile-history">{en ? "Background" : "Trayectoria"}<span>.</span></h2>
        <p>{en ? "Experience and education" : "Experiencia y formación"}</p>
        <div className={styles.dial} aria-hidden="true">
          <svg className={styles.orbit} viewBox="0 0 240 240" fill="none" stroke="currentColor" strokeWidth="2">
            {Array.from({ length: 14 }, (_, i) =>
              <ellipse key={i} cx="120" cy="120" rx="115" ry="51" transform={`rotate(${i * 180 / 14} 120 120)`} />)}
          </svg>
          <span key={entries[current].year}>{entries[current].year}</span>
        </div>
      </div>
      <div ref={list} className={styles.timeline}>
        {entries.map((item, i) => <article key={item.title} data-current={current === i}>
          <p className="eyebrow">{item.date}</p>
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          {item.note && <p>{item.note}</p>}
        </article>)}
        <ul className={styles.skills} aria-label={en ? "Tools and technologies" : "Herramientas y tecnologías"}>
          {["Figma", "JavaScript", "Next.js", "PostgreSQL", "Firebase"].map(skill => <li key={skill}>{skill}</li>)}
        </ul>
      </div>
    </div>
  </section>;
}
