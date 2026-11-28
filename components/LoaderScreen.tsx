"use client";

import AnimatedLogo from "./AnimatedLogo";
import { profile } from "@/content/site";

export default function LoaderScreen({ section = false }: { section?: boolean }) {
  return (
    <div className="navigation-loader" role="status" aria-live="polite" aria-atomic="true" data-lenis-prevent>
      <span className="loader-brand" aria-hidden="true">{profile.name}<span>Portfolio / Design & code</span></span>
      <div className="loader-center">
        <div className="loader-portrait"><AnimatedLogo active size={112} /></div>
        <p className="loader-title">A little motion.<br /><em>A new perspective.</em></p>
        <div className="loader-caption"><span className="loader-dot" aria-hidden="true" />{section ? "Moving to the next section" : "Getting your next page ready"}</div>
        <div className="loader-track" aria-hidden="true"><span /></div>
      </div>
      <span className="loader-footnote" aria-hidden="true">Thoughtfully designed. Carefully built.</span>
    </div>
  );
}
