"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function scrollToSection(target: HTMLElement, immediate = false) {
  if (immediate) {
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = window.scrollY + target.getBoundingClientRect().top - margin - padding;
    // Route jumps must also work before Lenis has measured the incoming page.
    activeLenis?.resize();
    activeLenis?.scrollTo(top, { immediate: true, force: true });
    window.scrollTo({ top, behavior: "instant" });
    activeLenis?.resize();
    return;
  }
  if (activeLenis) {
    // Sync native fragment jumps and browser scroll restoration before animating.
    activeLenis.resize();
    // Lenis reads the target's CSS scroll-margin itself.
    activeLenis.scrollTo(target, { immediate });
  } else {
    target.scrollIntoView({ behavior: immediate ? "instant" : "smooth", block: "start" });
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Respect user reduced-motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    function onHashChange() {
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (target) scrollToSection(target);
      } catch { /* Ignore malformed fragment identifiers. */ }
    }
    window.addEventListener("hashchange", onHashChange);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      activeLenis = null;
      window.removeEventListener("hashchange", onHashChange);
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
