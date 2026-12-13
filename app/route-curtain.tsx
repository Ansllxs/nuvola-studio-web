"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import useSmoothScroll from "./use-smooth-scroll";

type Phase = "off" | "down" | "up";

export default function RouteCurtain({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  useSmoothScroll(pathname);
  const [phase, setPhase] = useState<Phase>("off");
  const reduced = useRef(false);
  const pending = useRef<string | null>(null);
  const timers = useRef<number[]>([]);

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }

  function later(run: () => void, ms: number) {
    timers.current.push(window.setTimeout(run, ms));
  }

  function reveal() {
    pending.current = null;
    clearTimers();
    setPhase("up");
    later(() => setPhase("off"), 480);
  }

  useLayoutEffect(() => {
    const restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const reload = navigation?.type === "reload";
    if (reload) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    function onPageShow(event: PageTransitionEvent) {
      if (reload || (event.persisted && !location.hash)) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    window.addEventListener("pageshow", onPageShow);
    return () => {
      history.scrollRestoration = restoration;
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useLayoutEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { reduced.current = media.matches; };
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      clearTimers();
    };
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      let url: URL;
      try { url = new URL(href, location.href); } catch { return; }
      if (url.origin !== location.origin || link.hreflang || url.pathname.startsWith("/media/")) return;
      const next = `${url.pathname}${url.search}${url.hash}`;
      const here = `${location.pathname}${location.search}${location.hash}`;
      if (url.hash) return;
      event.preventDefault();
      if (url.pathname === location.pathname) {
        if (next !== here) router.push(next, { scroll: false });
        window.scrollTo({ top: 0, left: 0, behavior: reduced.current ? "instant" : "smooth" });
        return;
      }
      if (reduced.current) {
        router.push(next, { scroll: false });
        return;
      }
      pending.current = next;
      clearTimers();
      setPhase("down");
      later(() => {
        if (pending.current !== next) return;
        router.push(next, { scroll: false });
        later(() => { if (pending.current === next) reveal(); }, 720);
      }, 420);
    }

    function onPop() {
      if (reduced.current) return;
      pending.current = null;
      clearTimers();
      setPhase("down");
      later(() => setPhase("up"), 80);
      later(() => setPhase("off"), 540);
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    const frame = window.requestAnimationFrame(() => reveal());
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return <>
    {children}
    <div className={`route-curtain is-${phase}`} aria-hidden="true">
      <span className="curtain-a" />
      <span className="curtain-b" />
      <svg className="curtain-mark" viewBox="0 0 80 80">
        <path d="M40 4 L46.5 33.5 L76 40 L46.5 46.5 L40 76 L33.5 46.5 L4 40 L33.5 33.5 Z" />
      </svg>
    </div>
  </>;
}
