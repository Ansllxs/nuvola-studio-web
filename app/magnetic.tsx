"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export default function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  function move(event: PointerEvent<HTMLSpanElement>) {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = node.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * 0.28;
    const y = (event.clientY - box.top - box.height / 2) * 0.34;
    node.style.transform = `translate(${x}px, ${y}px)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return <span className="magnetic" ref={ref} onPointerMove={move} onPointerLeave={reset}>{children}</span>;
}
