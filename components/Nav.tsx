"use client";

import { navigation, profile, ui } from "@/content/site";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import AnimatedLogo from "./AnimatedLogo";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
  exit: { opacity: 0, transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const linkVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { ease: [0.22, 1, 0.36, 1], duration: 0.48 } },
  exit: { opacity: 0, y: -12, transition: { ease: [0.22, 1, 0.36, 1], duration: 0.24 } },
};

const links = navigation;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [logoFocused, setLogoFocused] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const menuToggle = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    const background = [document.getElementById("main-content"), document.querySelector("footer")].filter((node): node is HTMLElement => node instanceof HTMLElement);
    const previousInert = background.map(node => node.inert);
    background.forEach(node => { node.inert = true; });
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => menuPanel.current?.querySelector<HTMLAnchorElement>("a")?.focus());
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Tab") {
        const controls = [menuToggle.current, ...Array.from(menuPanel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [])].filter((node): node is HTMLButtonElement | HTMLAnchorElement => Boolean(node));
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }
    function onResize() { if (window.innerWidth >= 1024) setMenuOpen(false); }
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previousOverflow;
      background.forEach((node,index) => { node.inert = previousInert[index]; });
      menuToggle.current?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const isScrolled = window.scrollY > 36;
      if (isScrolled !== last) {
        last = isScrolled;
        setScrolled(isScrolled);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isFloating = scrolled && !menuOpen;

  return (
    <>
      <motion.header
        initial={reducedMotion ? false : { y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFloating ? "px-4 md:px-8 pt-3" : "px-0 pt-0"
        }`}
      >
        <nav
          className={`mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFloating
              ? "max-w-[1160px] rounded-full px-5 md:px-7 py-2.5 bg-[#F5F5F1]/90 backdrop-blur-xl border border-[#D9D9D2] shadow-[0_14px_40px_rgba(18,18,18,0.08)]"
              : menuOpen
              ? "max-w-[1296px] px-6 md:px-12 py-5 bg-[#121212]/95 border-b border-[#3A3A37]"
              : "max-w-[1296px] px-6 md:px-12 py-5 bg-transparent border-b border-transparent"
          }`}
        >
          {/* Mascot logo and name */}
          <Link
            href="/"
            className="group flex items-center gap-3 shrink-0"
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setLogoHovered(true);
            }}
            onPointerLeave={() => setLogoHovered(false)}
            onPointerCancel={() => setLogoHovered(false)}
            onFocus={() => setLogoFocused(true)}
            onBlur={() => setLogoFocused(false)}
          >
            <motion.span
              whileHover={reducedMotion ? undefined : { rotate: -6, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="inline-flex"
            >
              <AnimatedLogo active={logoHovered || logoFocused} size={isFloating ? 34 : 40} />
            </motion.span>
            <span
              className={`font-semibold text-[16px] md:text-[17px] tracking-tight transition-colors ${
                menuOpen ? "text-white" : "text-ink"
              }`}
            >
              {profile.name}
            </span>
          </Link>

          {/* Desktop Links with gliding hover pill */}
          <div
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {links.map((l) => {
              const isActive =
                pathname === l.href ||
                (l.href === "/app-icon-studio" && pathname === "/app-dev");
              const isHovered = hoveredHref === l.href;
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  aria-current={isActive ? "page" : undefined}
                  onMouseEnter={() => setHoveredHref(l.href)}
                  onFocus={() => setHoveredHref(l.href)}
                  onBlur={() => setHoveredHref(null)}
                  className="relative px-3.5 py-2 text-[14px] xl:text-[15px] font-medium transition-colors rounded-full"
                  style={{
                    color: isActive ? "#2B35FF" : isHovered ? "#121212" : "#5E5E58",
                  }}
                >
                  {isHovered && !reducedMotion && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white/90 border border-[#D9D9D2]/80 -z-10 shadow-xs"
                    />
                  )}
                  <span>{l.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] rounded-full"
                      style={{ background: "#2B35FF" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hire Me Pill */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <motion.div
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              <Link
                href="/contact"
                className={`group inline-flex items-center gap-2 rounded-full text-[14px] font-medium text-white transition-colors duration-300 bg-[#121212] hover:bg-[#2B35FF] ${
                  isFloating ? "px-5 py-2" : "px-6 py-2.5"
                }`}
              >
                <span>{ui.hire}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Animated Mobile Hamburger */}
          <button
            ref={menuToggle}
            className="lg:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-full"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? ui.menuClose : ui.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <motion.span
              animate={
                menuOpen
                  ? { rotate: 45, y: 4, backgroundColor: "#FFFFFF" }
                  : { rotate: 0, y: 0, backgroundColor: "#121212" }
              }
              transition={{ duration: 0.22 }}
              className="block w-5 h-0.5 rounded-full origin-center"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.16 }}
              className="block w-5 h-0.5 bg-ink rounded-full"
            />
            <motion.span
              animate={
                menuOpen
                  ? { rotate: -45, y: -4, backgroundColor: "#FFFFFF" }
                  : { rotate: 0, y: 0, backgroundColor: "#121212" }
              }
              transition={{ duration: 0.22 }}
              className="block w-5 h-0.5 rounded-full origin-center"
            />
          </button>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence mode="wait">
        {menuOpen && (
          <motion.div
            ref={menuPanel}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-nav-panel fixed inset-0 z-40 flex flex-col items-center px-6 overflow-y-auto"
            style={{ background: "#121212" }}
            variants={reducedMotion ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex flex-col items-center gap-5 py-2">
              {links.map((l) => (
                <motion.div
                  key={l.label}
                  variants={reducedMotion ? undefined : linkVariants}
                >
                  <Link
                    href={l.href}
                    className="text-3xl font-medium text-white hover:text-accent transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={reducedMotion ? undefined : linkVariants}>
                <Link
                  href="/contact"
                  className="mt-4 rounded-full px-8 py-3 text-sm font-medium text-white"
                  style={{ background: "#2B35FF" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {ui.hire}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
