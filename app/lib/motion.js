// Shared animation configuration for Lumière Vows.
// Durations: 0.6s - 1.1s (ease-out, play once). No bouncing, spinning, or flashing.

export const MOTION_CONFIG = {
  durations: {
    fast: 0.6,
    base: 0.8,
    medium: 0.95,
    slow: 1.1,
    pageFade: 0.5,
  },
  ease: {
    outCss: "cubic-bezier(0.22, 1, 0.36, 1)",
    outGsap: "power3.out",
    softOutGsap: "power2.out",
  },
  stagger: {
    tight: 0.06,
    base: 0.08,
    relaxed: 0.1,
  },
  scrollTrigger: {
    start: "top 86%",
    once: true,
  },
  lenis: {
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.0,
  },
};

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
