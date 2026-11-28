"use client";

import { MotionConfig } from "framer-motion";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Cursor />
        <ScrollProgress />
        <Nav />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  );
}
