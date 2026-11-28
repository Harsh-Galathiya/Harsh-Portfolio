"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import LoaderScreen from "./LoaderScreen";

export default function NavigationLoader({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [pending, startTransition] = useTransition();
  const [visible, setVisible] = useState(true);
  const [section, setSection] = useState(false);
  const started = useRef(0);
  const content = useRef<HTMLDivElement>(null);
  const sectionTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const focusAfterNavigation = useRef(false);
  const sectionTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self") || anchor.rel.includes("external")) return;
      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || !["http:", "https:"].includes(destination.protocol)) return;
      const samePage = destination.pathname === window.location.pathname && destination.search === window.location.search;
      if (samePage && !destination.hash) return;
      // Skip links must immediately move focus for keyboard users.
      if (anchor.classList.contains("skip-link")) return;
      let target: HTMLElement | null = null;
      if (samePage) {
        try { target = document.getElementById(decodeURIComponent(destination.hash.slice(1))); } catch { return; }
        if (!target) return;
      }
      event.preventDefault();
      clearTimeout(sectionTimer.current);
      started.current = performance.now();
      setSection(samePage);
      setVisible(true);
      focusAfterNavigation.current = true;
      sectionTarget.current = target;
      if (samePage) {
        sectionTimer.current = setTimeout(() => {
          window.history.pushState(null, "", destination.href);
          target?.scrollIntoView({ behavior: "instant", block: "start" });
          setVisible(false);
        }, reducedMotion ? 0 : 500);
      } else {
        startTransition(() => router.push(destination.pathname + destination.search + destination.hash));
      }
    }
    function onHistory() {
      started.current = performance.now();
      setSection(false);
      setVisible(true);
      focusAfterNavigation.current = true;
    }
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onHistory);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onHistory);
      clearTimeout(sectionTimer.current);
    };
  }, [router, reducedMotion]);

  useEffect(() => {
    if (!visible || pending || section) return;
    const remaining = Math.max(0, (reducedMotion ? 0 : 650) - (performance.now() - started.current));
    const timer = setTimeout(() => setVisible(false), remaining);
    return () => clearTimeout(timer);
  }, [visible, pending, section, reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    // A failed or cancelled navigation must never trap visitors behind the overlay.
    const timer = setTimeout(() => setVisible(false), 12000);
    document.body.style.overflow = "hidden";
    if (content.current) content.current.inert = true;
    return () => {
      clearTimeout(timer);
      // Always restore to "" — never capture a snapshot, as rapid navigations
      // can cause the snapshot to be "hidden" and leave the page permanently locked.
      document.body.style.overflow = "";
      if (content.current) content.current.inert = false;
    };
  }, [visible]);

  function restoreFocus() {
    if (!focusAfterNavigation.current) return;
    focusAfterNavigation.current = false;
    let hashTarget: HTMLElement | null = null;
    try { hashTarget = document.getElementById(decodeURIComponent(window.location.hash.slice(1))); } catch { /* Use main content. */ }
    const target = sectionTarget.current ?? hashTarget ?? document.getElementById("main-content");
    sectionTarget.current = null;
    if (target) {
      const hadTabIndex = target.hasAttribute("tabindex");
      if (!hadTabIndex) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (!hadTabIndex) target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
  }

  return (
    <>
      <div ref={content} aria-busy={visible || pending}>{children}</div>
      <AnimatePresence onExitComplete={restoreFocus}>
        {visible && (
          <motion.div key="navigation-loader" className="navigation-loader-layer" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -16 }} transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
            <LoaderScreen section={section} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
