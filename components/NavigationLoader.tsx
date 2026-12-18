"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import LoaderScreen from "./LoaderScreen";
import { scrollToSection } from "./SmoothScroll";

export default function NavigationLoader({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [pending, startTransition] = useTransition();
  const [visible, setVisible] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const focusAfterNavigation = useRef(false);
  const navigationHash = useRef<string | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self") || anchor.rel.includes("external") || anchor.classList.contains("skip-link")) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || !["http:", "https:"].includes(destination.protocol)) return;
      // Public documents and image assets must use native browser navigation.
      if (/\.(?:pdf|zip|png|jpe?g|webp|svg|ico|txt|xml)$/i.test(destination.pathname)) return;
      const samePage = destination.pathname === window.location.pathname && destination.search === window.location.search;
      if (samePage) {
        if (!destination.hash) return;
        let target: HTMLElement | null;
        try { target = document.getElementById(decodeURIComponent(destination.hash.slice(1))); } catch { return; }
        if (!target) return;
        event.preventDefault();
        window.history.pushState(null, "", destination.href);
        scrollToSection(target, !!reducedMotion);
        focusTarget(target);
        return;
      }
      event.preventDefault();
      focusAfterNavigation.current = true;
      navigationHash.current = destination.hash;
      startTransition(() => router.push(destination.pathname + destination.search + destination.hash, { scroll: !destination.hash }));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, reducedMotion]);

  useEffect(() => {
    if (!pending) { setVisible(false); return; }
    // Fast pages open immediately; only a genuinely pending navigation needs a loader.
    const timer = setTimeout(() => setVisible(true), 180);
    return () => clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if (pending) return;
    let frame = 0;
    let settledFrame = 0;
    let observer: MutationObserver | null = null;
    let timeout = 0;
    const restorePosition = () => { frame = requestAnimationFrame(() => { settledFrame = requestAnimationFrame(() => {
      let hashTarget: HTMLElement | null = null;
      const hash = navigationHash.current ?? window.location.hash;
      try { hashTarget = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { /* Ignore malformed fragments. */ }
      // A streamed route can update its pathname before its section is mounted.
      if (hash && !hashTarget) {
        if (!observer) {
          observer = new MutationObserver(restorePosition);
          observer.observe(document.body, { childList: true, subtree: true });
          timeout = window.setTimeout(() => observer?.disconnect(), 10000);
        }
        return;
      }
      observer?.disconnect();
      clearTimeout(timeout);
      navigationHash.current = null;
      if (hashTarget) scrollToSection(hashTarget, true);
      if (focusAfterNavigation.current) {
        focusAfterNavigation.current = false;
        const target = hashTarget ?? document.getElementById("main-content");
        if (target) focusTarget(target);
      }
    }); }); };
    if (document.readyState === "complete") restorePosition();
    else window.addEventListener("load", restorePosition, { once: true });
    window.addEventListener("pageshow", restorePosition);
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(settledFrame); clearTimeout(timeout); observer?.disconnect(); window.removeEventListener("load", restorePosition); window.removeEventListener("pageshow", restorePosition); };
  }, [pathname, pending]);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 12000);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (content.current) content.current.inert = true;
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      if (content.current) content.current.inert = false;
    };
  }, [visible]);

  return <><div ref={content} aria-busy={pending}>{children}</div><AnimatePresence>{visible && <motion.div key="navigation-loader" className="navigation-loader-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .15 }}><LoaderScreen /></motion.div>}</AnimatePresence></>;
}

function focusTarget(target: HTMLElement) {
  const hadTabIndex = target.hasAttribute("tabindex");
  if (!hadTabIndex) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  if (!hadTabIndex) target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
}
