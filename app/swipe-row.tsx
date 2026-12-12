"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useSite } from "./site-context";

type Props = {
  className: string;
  label: string;
  labels: string[];
  children: ReactNode;
  as?: "ul" | "ol" | "div";
};

export default function SwipeRow({ as: Row = "div", className, label, labels, children }: Props) {
  const { en } = useSite();
  const id = useId();
  const track = useRef<HTMLElement | null>(null);
  const [current, setCurrent] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    const observer = new ResizeObserver(() => {
      const mobile = getComputedStyle(row).overflowX === "auto";
      setScrollable(mobile);
      if (mobile) syncPosition(row);
      else setCurrent(0);
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  // All slides share a width. The last one snaps against the trailing edge.
  function show(index: number) {
    const row = track.current;
    const item = row?.children[index] as HTMLElement | undefined;
    if (!row || !item) return;
    row.scrollTo({
      left: item.offsetLeft - (row.children[0] as HTMLElement).offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  function syncPosition(row: HTMLElement) {
    if (row.children.length < 2) return;
    const step = (row.children[1] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
    if (step <= 0 || row.scrollWidth <= row.clientWidth) return;
    const last = row.children.length - 1;
    const end = row.scrollWidth - row.clientWidth;
    const nearEnd = row.scrollLeft >= ((last - 1) * step + end) / 2;
    setCurrent(nearEnd ? last : Math.max(0, Math.round(row.scrollLeft / step)));
  }

  return <>
    <div className="swipe-navigation" role="group" aria-label={label}>
      <span>{en ? "Swipe to explore" : "Deslizá para explorar"}</span>
      <div>{labels.map((name, index) => <button key={name} type="button" aria-controls={id}
        aria-label={(en ? "Show " : "Mostrar ") + name} aria-pressed={current === index}
        onClick={() => show(index)}><span /></button>)}</div>
    </div>
    <Row id={id} className={className + " swipe-row"} ref={(node: HTMLElement | null) => { track.current = node; }}
      role={Row === "div" ? "region" : undefined} aria-label={label} tabIndex={scrollable ? 0 : undefined}
      onScroll={event => syncPosition(event.currentTarget)} onKeyDown={(event) => {
        if (event.currentTarget !== event.target || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        if (event.currentTarget.scrollWidth <= event.currentTarget.clientWidth) return;
        event.preventDefault();
        show(current + (event.key === "ArrowRight" ? 1 : -1));
      }}>
      {children}
    </Row>
  </>;
}
