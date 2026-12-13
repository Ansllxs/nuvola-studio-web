"use client";

import { useEffect } from "react";

// Scale wheel and trackpad travel separately from the time it takes to settle.
const WHEEL_SCALE = 0.8;
const RESPONSE_MS = 135;

export default function useSmoothScroll(pathname: string) {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const events = new AbortController();
    const { signal } = events;
    let frame = 0;
    let lastTime = 0;
    let position = 0;
    let target = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function advance(time: number) {
      // Yield if focus, an anchor or the scrollbar moved the document.
      if (Math.abs(window.scrollY - position) > 1) return stop();
      const elapsed = lastTime ? Math.min(50, time - lastTime) : 1000 / 60;
      lastTime = time;
      position += (target - position) * (1 - Math.exp(-elapsed / RESPONSE_MS));
      if (Math.abs(target - position) < 0.5) position = target;

      // Keep native scroll coordinates for sticky elements and CSS timelines.
      window.scrollTo({ top: position, behavior: "instant" });
      if (position === target) stop();
      else frame = requestAnimationFrame(advance);
    }

    function wheel(event: WheelEvent) {
      if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
          (event.target instanceof Element && event.target.closest("dialog, textarea, input, select, [contenteditable]")) ||
          document.querySelector("dialog[open]")) return stop();

      const y = window.scrollY;
      const root = document.documentElement;
      const limit = root.scrollHeight - root.clientHeight;
      if (limit <= 0 || y < 0 || y > limit) return stop();

      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? root.clientHeight : 1;
      const delta = event.deltaY * unit * WHEEL_SCALE;
      if (!frame || Math.abs(y - position) > 1) position = target = y;
      // Reversing direction should respond immediately, even during a long flick.
      if ((target - position) * delta < 0) target = position;
      target = Math.max(0, Math.min(limit, target + delta));
      if (target === position) return stop();
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(advance);
    }

    function syncMotion() {
      stop();
      if (motion.matches) window.addEventListener("wheel", wheel, { passive: false, signal });
      else window.removeEventListener("wheel", wheel);
    }

    syncMotion();
    motion.addEventListener("change", syncMotion, { signal });
    for (const type of ["pointerdown", "touchstart", "keydown", "hashchange", "popstate", "resize", "pagehide"]) {
      window.addEventListener(type, stop, { signal, passive: true, capture: true });
    }
    document.addEventListener("visibilitychange", stop, { signal });
    return () => {
      events.abort();
      stop();
    };
  }, [pathname]);
}
