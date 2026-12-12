"use client";

import { useSite } from "./site-context";

import { useEffect, useRef, useState } from "react";

const duration = 5600;
const sessionKey = "nuvola-intro-v1";

function ease(time: number) {
  return (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, time)))) / 2;
}

export default function Loader({ lines, viewBox }: { lines: { transform: string; path: string }[]; viewBox: string }) {
  const { en } = useSite();
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef({ paused: false, elapsed: 0, wake: () => {} });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    const clock = player.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The introduction can still play if storage is unavailable.
    }
    if (reduced.matches || window.location.hash) return;

    const drawing = element.querySelector<SVGGElement>(".loader-outlines")!;
    const fill = element.querySelector<SVGGElement>(".loader-fill")!;
    const artwork = element.querySelector<SVGSVGElement>("svg")!;
    element.showModal();
    const contours = [...drawing.querySelectorAll("path")].map((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      return { path, length, delay: Number(path.dataset.delay) };
    });

    let frame = 0;
    let previous: number | null = null;

    function paint(time: number) {
      for (const { path, length, delay } of contours) {
        path.style.strokeDashoffset = String(length * (1 - ease((time - delay) / 2650)));
      }
      const fillProgress = ease((time - 3100) / 700);
      drawing.style.opacity = String(1 - fillProgress);
      fill.style.opacity = String(fillProgress);
      artwork.style.opacity = String(1 - ease((time - 5000) / 600));
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
    }

    function wake() {
      if (!frame && element?.open && !document.hidden && !clock.paused) frame = requestAnimationFrame(tick);
    }

    function tick(time: number) {
      frame = 0;
      if (previous !== null) clock.elapsed += time - previous;
      previous = time;
      paint(clock.elapsed);
      if (clock.elapsed >= duration) element?.close();
      else wake();
    }

    function visibility() {
      stop();
      wake();
    }

    function motionChanged() {
      if (reduced.matches) element?.close();
    }

    function closed() {
      if (element?.open) return;
      stop();
      try { sessionStorage.setItem(sessionKey, "seen"); } catch { /* Optional storage. */ }
    }

    clock.elapsed = 0;
    clock.wake = () => {
      stop();
      paint(clock.elapsed);
      wake();
    };
    paint(0);
    wake();

    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", stop);
    window.addEventListener("pageshow", wake);
    reduced.addEventListener("change", motionChanged);
    element.addEventListener("close", closed);

    return () => {
      stop();
      clock.wake = () => {};
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", stop);
      window.removeEventListener("pageshow", wake);
      reduced.removeEventListener("change", motionChanged);
      element.removeEventListener("close", closed);
      if (element.open) element.close();
    };
  }, []);

  function playback(replay = false) {
    const clock = player.current;
    if (replay) clock.elapsed = 0;
    clock.paused = replay ? false : !clock.paused;
    setPaused(clock.paused);
    clock.wake();
  }

  return <dialog className="brand-loader" ref={dialog} aria-label={en ? "Nuvola Studio intro" : "Animación de bienvenida de Nuvola Studio"}>
    <svg viewBox={viewBox} role="img" aria-label="nuvola studio, design & development">
      <g className="loader-outlines" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {lines.map(({ transform, path }, lineIndex) => {
          const contours = path.split(/(?=\bM\b)/).filter(Boolean);
          return <g key={transform} transform={transform} strokeWidth={lineIndex === 0 ? 1 : 3}>
            {contours.map((contour, index) => <path key={index} d={contour}
              data-delay={lineIndex * 120 + 220 * index / Math.max(1, contours.length - 1)} />)}
          </g>;
        })}
      </g>
      <g className="loader-fill" fill="currentColor">
        {lines.map(({ transform, path }) => <path key={transform} transform={transform} d={path} />)}
      </g>
    </svg>
    <div className="loader-controls">
      <button autoFocus onClick={() => dialog.current?.close()}>{en ? "Skip" : "Saltar"}</button>
      <button onClick={() => playback()}>{en ? (paused ? "Play" : "Pause") : paused ? "Reproducir" : "Pausar"}</button>
      <button onClick={() => playback(true)}>{en ? "Replay" : "Repetir"}</button>
    </div>
  </dialog>;
}
