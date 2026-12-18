"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";

export default function AnimatedLogo({ active, size = 40 }: { active: boolean; size?: number }) {
  const container = useRef<HTMLSpanElement>(null);
  const animation = useRef<AnimationItem | null>(null);
  const activeRef = useRef(active);
  const [ready, setReady] = useState(false);
  const [requested, setRequested] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  activeRef.current = active;

  useEffect(() => { if (active) setRequested(true); }, [active]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || !requested) return;
    let disposed = false;
    let player: AnimationItem | undefined;

    async function load() {
      try {
        const { default: lottie } = await import("lottie-web");
        if (disposed || !container.current) return;
        player = lottie.loadAnimation({
          container: container.current,
          renderer: "svg",
          loop: true,
          autoplay: false,
          path: "/logo-animation.json",
          rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
        });
        animation.current = player;
        player.addEventListener("DOMLoaded", () => {
          if (disposed) return;
          setReady(true);
          if (activeRef.current) player?.play();
          else player?.goToAndStop(0, true);
        });
        player.addEventListener("data_failed", () => {
          if (!disposed) setReady(false);
        });
      } catch {
        // Keep the original image if the animation cannot be loaded.
      }
    }

    void load();
    return () => {
      disposed = true;
      animation.current = null;
      player?.destroy();
      setReady(false);
    };
  }, [reducedMotion, requested]);

  useEffect(() => {
    if (!ready || reducedMotion) return;
    if (active) animation.current?.play();
    else animation.current?.goToAndStop(0, true);
  }, [active, ready, reducedMotion]);

  return (
    <span aria-hidden="true" className="relative block shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size }}>
      <Image src="/mascot.png" alt="" width={size} height={size} priority sizes={`${size}px`} className="h-full w-full object-cover" />
      <span
        ref={container}
        className="pointer-events-none absolute inset-0 block"
        style={{ visibility: ready && !reducedMotion ? "visible" : "hidden" }}
      />
    </span>
  );
}
