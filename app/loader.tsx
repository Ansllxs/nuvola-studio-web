"use client";

import { useEffect, useRef } from "react";
import { useSite } from "./site-context";

const duration = 5600;
const sessionKey = "nuvola-intro-v1";

function ease(time: number) {
  return (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, time)))) / 2;
}

export default function Loader({ lines, viewBox }: { lines: { transform: string; path: string }[]; viewBox: string }) {
  const { en } = useSite();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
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

    let elapsed = 0;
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
      if (!frame && element?.open && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function tick(time: number) {
      frame = 0;
      if (previous !== null) elapsed += time - previous;
      previous = time;
      paint(elapsed);
      if (elapsed >= duration) element?.close();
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

    paint(0);
    wake();

    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", stop);
    window.addEventListener("pageshow", wake);
    reduced.addEventListener("change", motionChanged);
    element.addEventListener("close", closed);

    return () => {
      stop();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", stop);
      window.removeEventListener("pageshow", wake);
      reduced.removeEventListener("change", motionChanged);
      element.removeEventListener("close", closed);
      if (element.open) element.close();
    };
  }, []);

  return <dialog className="brand-loader" ref={dialog}
    aria-label={en ? "Nuvola Studio intro. Press Escape to skip." : "Animación de Nuvola Studio. Presioná Escape para saltar."}
    onClick={event => event.currentTarget.close()}
    onKeyDown={event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.currentTarget.close();
      }
    }}>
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
  </dialog>;
}
