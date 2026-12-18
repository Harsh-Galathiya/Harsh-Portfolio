"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function Cursor() {
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  // High-performance MotionValues: Zero React re-renders on mousemove
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth inertial spring for the trailing ring
  const ringX = useSpring(rawX, { damping: 24, stiffness: 280, mass: 0.4 });
  const ringY = useSpring(rawY, { damping: 24, stiffness: 280, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches || reducedMotion) return;
    setVisible(true);
    document.documentElement.classList.add("has-custom-cursor");

    let lastHover = false;
    const move = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const isInteractive = Boolean(
        el.closest("a") ||
        el.closest("button") ||
        el.tagName === "A" ||
        el.tagName === "BUTTON"
      );
      if (isInteractive !== lastHover) {
        lastHover = isInteractive;
        setHovering(isInteractive);
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [rawX, rawY, reducedMotion]);

  if (!visible || reducedMotion) return null;

  return (
    <>
      {/* Center sharp dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[999] rounded-full will-change-transform"
        style={{
          width: 8,
          height: 8,
          background: "#2B35FF",
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />

      {/* Trailing smooth ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[998] rounded-full will-change-transform"
        style={{
          width: 36,
          height: 36,
          border: "1.5px solid rgba(43, 53, 255, 0.4)",
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovering ? 1.35 : 1,
          opacity: hovering ? 0.9 : 0.5,
          borderColor: hovering ? "#2B35FF" : "rgba(43, 53, 255, 0.4)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />
    </>
  );
}
