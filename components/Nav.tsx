"use client";


import { navigation, profile, ui } from "@/content/site";
import { useState, useEffect } from "react";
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
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const isScrolled = window.scrollY > 30;
      if (isScrolled !== last) {
        last = isScrolled;
        setScrolled(isScrolled);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: (scrolled || menuOpen) ? "rgba(245, 245, 241, 0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid #D9D9D2" : "1px solid transparent",
        }}
      >
        <nav className="mx-auto flex max-w-[1296px] items-center justify-between px-6 md:px-12 py-5">
          {/* Mascot logo and name */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setLogoHovered(true); }}
            onPointerLeave={() => setLogoHovered(false)}
            onPointerCancel={() => setLogoHovered(false)}
            onFocus={() => setLogoFocused(true)}
            onBlur={() => setLogoFocused(false)}
          >
            <AnimatedLogo active={logoHovered || logoFocused} />
            <span className="font-semibold text-[17px] tracking-tight text-ink">
              {profile.name}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-4 lg:gap-6">
            {links.map((l) => {
              const isActive = pathname === l.href || (l.href === "/app-icon-studio" && pathname === "/app-dev");
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  aria-current={isActive ? "page" : undefined}
                  className="text-[15px] font-medium transition-colors relative py-1"
                  style={{
                    color: isActive ? "#2B35FF" : "#5E5E58",
                  }}
                >
                  {l.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px]"
                      style={{ background: "#2B35FF" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hire Me Pill */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="rounded-full px-6 py-2.5 text-[14px] font-medium text-white transition-all hover:opacity-90 hover:scale-[1.02]"
              style={{ background: "#121212" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#2B35FF"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#121212"; }}
            >
              {ui.hire}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? ui.menuClose : ui.menuOpen} aria-expanded={menuOpen} aria-controls="mobile-navigation"
          >
            <span className="block w-5 h-0.5 bg-ink" />
            <span className="block w-5 h-0.5 bg-ink" />
            <span className="block w-5 h-0.5 bg-ink" />
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence mode="wait">
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-40 flex flex-col justify-center items-center px-6"
            style={{ background: "#121212" }}
            variants={reducedMotion ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex flex-col items-center gap-8">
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

