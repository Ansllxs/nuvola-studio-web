export const BEAT = 3000;
export const WIPE = 840;
export const FLIP_MS = 880;
export const FLIP_EASE = "cubic-bezier(.16, 1, .3, 1)";

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Transform that places an element laid out at `laid` so it visually occupies `from`. Origin must be 0 0. */
export function sharedShift(from: DOMRect, laid: DOMRect) {
  const width = laid.width || 1;
  const height = laid.height || 1;
  return `translate(${from.left - laid.left}px, ${from.top - laid.top}px) scale(${from.width / width}, ${from.height / height})`;
}

export function viewportInset(rect: DOMRect) {
  return `inset(${rect.top}px ${window.innerWidth - rect.right}px ${window.innerHeight - rect.bottom}px ${rect.left}px)`;
}
