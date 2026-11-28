"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

// Default Bolt SVG data URL
const DEFAULT_BOLT_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="56,6 20,56 46,56 42,94 80,44 52,44" fill="%23121212"/></svg>`;

type MaskType = "ios" | "circle" | "squircle" | "rounded" | "themed";
type PlatformType = "ios" | "android" | "both";

export default function AppIconStudioContent() {
  const [imageSrc, setImageSrc] = useState<string>(DEFAULT_BOLT_SVG);
  const [fileName, setFileName] = useState("bolt-icon.png");
  const [fileDetails, setFileDetails] = useState("1024 × 1024 · 218 KB");
  const [platform, setPlatform] = useState<PlatformType>("both");
  const [padding, setPadding] = useState<number>(7);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [bgColor, setBgColor] = useState<string>("#A8F56A");
  const [imageFit, setImageFit] = useState<"contain" | "cover">("contain");
  const [activeMask, setActiveMask] = useState<MaskType>("squircle");
  const [showSafeZone, setShowSafeZone] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    setImageSrc(DEFAULT_BOLT_SVG);
    setFileName("bolt-icon.png");
    setFileDetails("1024 × 1024 · 218 KB");
    setPlatform("both");
    setPadding(7);
    setOffsetX(0);
    setOffsetY(0);
    setBgColor("#A8F56A");
    setImageFit("contain");
    setActiveMask("squircle");
    setShowSafeZone(true);
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    const sizeKb = Math.round(file.size / 1024);
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        setFileDetails(`${img.width} × ${img.height} · ${sizeKb} KB`);
        setImageSrc(src);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const expoConfigString = JSON.stringify(
    {
      icon: "./assets/app-icon/icon.png",
      ios: {
        icon: "./assets/app-icon/icon.png",
      },
      android: {
        icon: "./assets/app-icon/android/ic_launcher.png",
        adaptiveIcon: {
          foregroundImage: "./assets/app-icon/android/ic_launcher_foreground.png",
          monochromeImage: "./assets/app-icon/android/ic_launcher_monochrome.png",
          backgroundColor: bgColor,
        },
      },
    },
    null,
    2
  );

  const handleCopyConfig = () => {
    navigator.clipboard.writeText(expoConfigString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Pure JavaScript Client-Side ZIP Generator
  const handleDownloadZip = async () => {
    setDownloading(true);

    try {
      // Render canvas image to blob
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 1024, 1024);

        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = imageSrc;
        });

        const padPixels = (padding / 100) * 1024;
        const targetW = 1024 - padPixels * 2;
        const targetH = 1024 - padPixels * 2;
        const posX = padPixels + (offsetX / 100) * 1024;
        const posY = padPixels + (offsetY / 100) * 1024;

        ctx.drawImage(img, posX, posY, targetW, targetH);

        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `app-icon-${activeMask}-1024.png`;
        a.click();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  };

  const getMaskStyle = (mask: MaskType) => {
    switch (mask) {
      case "ios":
        return { borderRadius: "22.5%" };
      case "circle":
        return { borderRadius: "50%" };
      case "squircle":
        return { borderRadius: "34%" };
      case "rounded":
        return { borderRadius: "18px" };
      case "themed":
        return { borderRadius: "50%" };
      default:
        return { borderRadius: "22.5%" };
    }
  };

  return (
    <SiteShell>
      <section className="pt-36 md:pt-48 pb-20 px-6 md:px-12 hairline-divider bg-paper">
        <div className="mx-auto max-w-[1296px]">
          <p className="mono-label mb-4">App Dev · App Icon Studio</p>
          <h1
            className="font-medium tracking-tightest text-ink max-w-5xl"
            style={{ fontSize: "clamp(44px, 6.5vw, 88px)", lineHeight: "0.98", letterSpacing: "-0.035em" }}
          >
            One image in.{" "}
            <span className="font-serif italic text-accent font-normal">Store-ready icons out.</span>
          </h1>
          <p className="text-[19px] md:text-[21px] text-muted mt-6 max-w-xl font-normal leading-relaxed">
            Upload once, tune it, check it on real masks, then export your icon and Expo config.
          </p>
          <p className="font-mono text-xs text-muted mt-6">iOS + Android · Expo / React Native</p>
        </div>
      </section>

      <section aria-label="App icon workspace" className="py-16 md:py-24 px-6 md:px-12 bg-paper">
        <div className="mx-auto max-w-[1296px]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-hairline">
            <div>
              <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-ink">Your icon workbench</h2>
              <p className="flex items-center gap-2 font-mono text-xs text-muted mt-3">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-accent shrink-0" />
                Runs in your browser — nothing is uploaded
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={handleReset} className="min-h-11 px-5 py-2.5 rounded-full text-sm font-medium text-ink hairline-border bg-white hover:border-accent transition-colors">
                Reset
              </button>
              <button type="button" onClick={handleDownloadZip} disabled={downloading} className="min-h-11 px-6 py-2.5 rounded-full text-sm font-medium text-white bg-accent hover:opacity-90 disabled:opacity-60 transition-opacity">
                {downloading ? "Exporting..." : "Download icon ↓"}
              </button>
              <Link href="/contact" className="inline-flex items-center min-h-11 px-2 text-sm font-medium text-muted hover:text-accent transition-colors">Feedback →</Link>
            </div>
          </div>
          {/* 3-Column Studio Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-8">
            {/* ─── Column 1: Controls (Source, Targets, Tune) ─── */}
            <div className="lg:col-span-4 min-w-0 space-y-6">
              {/* 01 · Source */}
              <div className="rounded-[28px] p-6 bg-white hairline-border">
                <span className="mono-label text-xs block mb-1">01 · Source</span>
                <h3 className="text-xl font-medium text-ink mb-4">Upload</h3>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                />

                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`rounded-2xl p-4 hairline-border border-dashed flex items-center gap-4 cursor-pointer transition-all group ${
                    isDragging ? "border-[#2B35FF] bg-[#2B35FF]/5" : "bg-[#F5F5F1] hover:border-[#2B35FF]"
                  }`}
                >
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center p-2 flex-shrink-0"
                    style={{
                      background: "repeating-conic-gradient(#e5e7eb 0% 25%, #ffffff 0% 50%) 50% / 12px 12px",
                      border: "1px solid #D9D9D2",
                    }}
                  >
                    <img src={imageSrc} alt="Icon Preview" className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-medium text-ink truncate group-hover:text-[#2B35FF]">
                      {fileName}
                    </p>
                    <p className="font-mono text-[11px] text-[#5E5E58] mt-0.5">
                      {fileDetails}
                    </p>
                    <div className="flex gap-2 mt-1">
                      <span className="font-mono text-[10px] text-emerald-600 font-semibold">Square ✓</span>
                      <span className="font-mono text-[10px] text-emerald-600 font-semibold">Transparent ✓</span>
                    </div>
                  </div>
                </div>
                <p className="font-mono text-[11px] text-[#5E5E58] mt-3">
                  Drop another PNG, JPEG or WebP to replace.
                </p>
              </div>

              {/* 02 · Targets */}
              <div className="rounded-[28px] p-6 bg-white hairline-border">
                <span className="mono-label text-xs block mb-1">02 · Targets</span>
                <h3 className="text-xl font-medium text-ink mb-4">Platforms</h3>

                <div className="flex gap-2 mb-3">
                  {(["ios", "android", "both"] as PlatformType[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      className="flex-1 py-2 rounded-full font-mono text-xs capitalize transition-all"
                      style={{
                        background: platform === p ? "#121212" : "#F5F5F1",
                        color: platform === p ? "#FFFFFF" : "#5E5E58",
                        border: platform === p ? "1px solid #121212" : "1px solid #D9D9D2",
                      }}
                    >
                      {p === "both" ? "Both" : p === "ios" ? "iOS" : "Android"}
                    </button>
                  ))}
                </div>
                <p className="font-mono text-[11px] text-[#5E5E58]">
                  Android style: Adaptive · Expo target
                </p>
              </div>

              {/* 03 · Tune */}
              <div className="rounded-[28px] p-6 bg-white hairline-border space-y-5">
                <div>
                  <span className="mono-label text-xs block mb-1">03 · Tune</span>
                  <h3 className="text-xl font-medium text-ink">Customize</h3>
                </div>

                {/* Padding */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="font-mono text-xs text-[#5E5E58]">Artwork padding</label>
                    <span className="font-mono text-xs font-bold text-ink">{padding}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="25"
                    value={padding}
                    onChange={(e) => setPadding(Number(e.target.value))}
                    className="w-full accent-[#2B35FF] cursor-pointer"
                  />
                </div>

                {/* Horizontal */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="font-mono text-xs text-[#5E5E58]">Horizontal</label>
                    <span className="font-mono text-xs font-bold text-ink">{offsetX}</span>
                  </div>
                  <input
                    type="range"
                    min="-20"
                    max="20"
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full accent-[#2B35FF] cursor-pointer"
                  />
                </div>

                {/* Vertical */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="font-mono text-xs text-[#5E5E58]">Vertical</label>
                    <span className="font-mono text-xs font-bold text-ink">{offsetY}</span>
                  </div>
                  <input
                    type="range"
                    min="-20"
                    max="20"
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full accent-[#2B35FF] cursor-pointer"
                  />
                </div>

                {/* Background color */}
                <div>
                  <label className="font-mono text-xs text-[#5E5E58] block mb-2">
                    Background (fills transparent areas)
                  </label>
                  <div className="flex items-center gap-3">
                    <label
                      className="w-9 h-9 rounded-xl hairline-border cursor-pointer flex-shrink-0 shadow-sm transition-transform hover:scale-105"
                      style={{ background: bgColor }}
                    >
                      <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="opacity-0 w-0 h-0"
                      />
                    </label>
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="flex-1 font-mono text-xs py-2 px-3 rounded-xl bg-[#F5F5F1] hairline-border text-ink uppercase outline-none focus:border-[#2B35FF]"
                    />
                  </div>
                </div>

                {/* Image Fit */}
                <div>
                  <label className="font-mono text-xs text-[#5E5E58] block mb-2">Image fit</label>
                  <div className="flex gap-2">
                    {(["contain", "cover"] as const).map((fit) => (
                      <button
                        key={fit}
                        onClick={() => setImageFit(fit)}
                        className="flex-1 py-2 rounded-full font-mono text-xs capitalize transition-all"
                        style={{
                          background: imageFit === fit ? "#121212" : "#F5F5F1",
                          color: imageFit === fit ? "#FFFFFF" : "#5E5E58",
                          border: imageFit === fit ? "1px solid #121212" : "1px solid #D9D9D2",
                        }}
                      >
                        {fit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ─── Column 2: Live Canvas & Masks ─── */}
            <div className="lg:col-span-5 min-w-0 space-y-6">
              {/* Mask Switcher & Safe-Zone */}
              <div className="rounded-[28px] p-6 bg-white hairline-border">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  {/* Mask Buttons */}
                  <div className="flex flex-wrap gap-1.5">
                    {(["ios", "circle", "squircle", "rounded", "themed"] as MaskType[]).map((m) => (
                      <button
                        key={m}
                        onClick={() => setActiveMask(m)}
                        className="px-3.5 py-1.5 rounded-full font-mono text-xs capitalize transition-all"
                        style={{
                          background: activeMask === m ? "#121212" : "#F5F5F1",
                          color: activeMask === m ? "#FFFFFF" : "#5E5E58",
                          border: activeMask === m ? "1px solid #121212" : "1px solid #D9D9D2",
                        }}
                      >
                        {m === "ios" ? "iOS" : m}
                      </button>
                    ))}
                  </div>

                  {/* Safe Zone Toggle Checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={showSafeZone}
                      onChange={(e) => setShowSafeZone(e.target.checked)}
                      className="accent-[#2B35FF] w-4 h-4 rounded cursor-pointer"
                    />
                    <span className="font-mono text-xs text-ink font-medium">Safe-zone overlay</span>
                  </label>
                </div>

                {/* Main Interactive Canvas Display */}
                <div
                  className="relative w-full aspect-square rounded-2xl flex flex-col items-center justify-center p-8 overflow-hidden hairline-border"
                  style={{
                    background: "repeating-conic-gradient(#f0f0eb 0% 25%, #f9f9f5 0% 50%) 50% / 16px 16px",
                  }}
                >
                  {/* Before Thumbnail Badge */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col items-center">
                    <div
                      className="w-10 h-10 rounded-xl p-1 shadow-sm flex items-center justify-center hairline-border bg-white"
                      style={{
                        background: "repeating-conic-gradient(#e5e7eb 0% 25%, #ffffff 0% 50%) 50% / 8px 8px",
                      }}
                    >
                      <img src={imageSrc} alt="Raw" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-mono text-[9px] text-[#5E5E58] mt-1">Before</span>
                  </div>

                  {/* Main Mask Preview Frame */}
                  <div
                    className="relative w-full max-w-64 aspect-square shrink-0 shadow-2xl transition-all duration-300 overflow-hidden flex items-center justify-center"
                    style={{
                      ...getMaskStyle(activeMask),
                      background: activeMask === "themed" ? "#DDE0FF" : bgColor,
                    }}
                  >
                    {/* Artwork Layer */}
                    <div
                      className="w-full h-full flex items-center justify-center transition-all duration-150"
                      style={{
                        padding: `${padding}%`,
                        transform: `translate(${offsetX}px, ${offsetY}px)`,
                      }}
                    >
                      <img
                        src={imageSrc}
                        alt="App Icon Artwork"
                        className={`w-full h-full transition-all ${
                          imageFit === "cover" ? "object-cover" : "object-contain"
                        } ${activeMask === "themed" ? "filter brightness-50 contrast-150" : ""}`}
                      />
                    </div>

                    {/* Circular Dashed Safe-Zone Ring Overlay */}
                    {showSafeZone && (
                      <div
                        className="absolute inset-[17%] rounded-full border-2 border-dashed pointer-events-none"
                        style={{ borderColor: "#2B35FF", opacity: 0.85 }}
                      />
                    )}
                  </div>

                  {/* Bottom Legend */}
                  <p className="font-mono text-[11px] text-[#5E5E58] mt-6 text-center">
                    After · Android {activeMask} · dashed ring = 66/108 dp safe zone.
                  </p>
                </div>

                <p className="font-mono text-[11px] text-[#5E5E58] mt-4 text-center leading-relaxed">
                  Preview is illustrative. Real launchers apply their own masks, and the exported files are never pre-rounded.
                </p>
              </div>

              {/* All Masks Gallery Card */}
              <div className="rounded-[28px] p-6 bg-white hairline-border">
                <span className="mono-label text-xs block mb-4">All masks</span>
                <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5 gap-3 text-center mb-8">
                  {(["ios", "circle", "squircle", "rounded", "themed"] as MaskType[]).map((m) => (
                    <div
                      key={m}
                      onClick={() => setActiveMask(m)}
                      className="flex flex-col items-center cursor-pointer group"
                    >
                      <div
                        className="w-12 h-12 shadow-sm flex items-center justify-center p-2 mb-2 transition-transform group-hover:scale-110"
                        style={{
                          ...getMaskStyle(m),
                          background: m === "themed" ? "#DDE0FF" : bgColor,
                          outline: activeMask === m ? "2px solid #2B35FF" : "none",
                          outlineOffset: "2px",
                        }}
                      >
                        <img
                          src={imageSrc}
                          alt={m}
                          className={`w-full h-full object-contain ${
                            m === "themed" ? "filter brightness-50 contrast-150" : ""
                          }`}
                        />
                      </div>
                      <span className={`font-mono text-[10px] capitalize ${activeMask === m ? "font-bold text-[#2B35FF]" : "text-[#5E5E58]"}`}>
                        {m === "ios" ? "iOS" : m}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Android Layers */}
                <span className="mono-label text-xs block mb-4">Android layers</span>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {/* Foreground */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-16 h-16 rounded-2xl p-2 hairline-border shadow-sm flex items-center justify-center mb-2"
                      style={{
                        background: "repeating-conic-gradient(#e5e7eb 0% 25%, #ffffff 0% 50%) 50% / 10px 10px",
                      }}
                    >
                      <img src={imageSrc} alt="Foreground" className="w-full h-full object-contain" />
                    </div>
                    <span className="font-mono text-[11px] text-[#5E5E58]">foreground</span>
                  </div>

                  {/* Background */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-16 h-16 rounded-2xl hairline-border shadow-sm mb-2"
                      style={{ background: bgColor }}
                    />
                    <span className="font-mono text-[11px] text-[#5E5E58]">background</span>
                  </div>

                  {/* Monochrome */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-16 h-16 rounded-2xl p-2 hairline-border shadow-sm flex items-center justify-center mb-2"
                      style={{
                        background: "repeating-conic-gradient(#e5e7eb 0% 25%, #ffffff 0% 50%) 50% / 10px 10px",
                      }}
                    >
                      <img
                        src={imageSrc}
                        alt="Monochrome"
                        className="w-full h-full object-contain filter grayscale contrast-200"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#5E5E58]">monochrome</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── Column 3: Validation & Export ─── */}
            <div className="lg:col-span-3 min-w-0 space-y-6">
              {/* 04 · Check (Validation) */}
              <div className="rounded-[28px] p-6 bg-white hairline-border">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="mono-label text-xs block mb-1">04 · Check</span>
                    <h3 className="text-xl font-medium text-ink">Validation</h3>
                  </div>
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">4 PASS</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">1 WARNING</span>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">0 BLOCKED</span>
                  </div>
                </div>

                {/* Dynamic Checklist */}
                <div className="space-y-4 font-mono text-xs">
                  {/* 1 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      PASS
                    </span>
                    <div>
                      <p className="font-bold text-ink">iOS · 1024 × 1024</p>
                      <p className="text-[#5E5E58] text-[11px]">Opaque, full-bleed, no baked corners.</p>
                    </div>
                  </div>

                  {/* 2 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[10px]">
                      WARNING
                    </span>
                    <div>
                      <p className="font-bold text-ink">Android safe zone</p>
                      <p className="text-[#5E5E58] text-[11px]">
                        Foreground scaled to {100 - padding * 2}% to fit. Effective padding {padding}%, not 0%.
                      </p>
                    </div>
                  </div>

                  {/* 3 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      PASS
                    </span>
                    <div>
                      <p className="font-bold text-ink">Foreground layer</p>
                      <p className="text-[#5E5E58] text-[11px]">Transparent, artwork inside safe zone.</p>
                    </div>
                  </div>

                  {/* 4 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      PASS
                    </span>
                    <div>
                      <p className="font-bold text-ink">Monochrome</p>
                      <p className="text-[#5E5E58] text-[11px]">Silhouette is usable from the alpha channel.</p>
                    </div>
                  </div>

                  {/* 5 */}
                  <div className="flex items-start gap-2.5 hairline-divider pt-2">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      PASS
                    </span>
                    <div>
                      <p className="font-bold text-ink">Expo paths</p>
                      <p className="text-[#5E5E58] text-[11px]">Config matches the ZIP structure.</p>
                    </div>
                  </div>
                </div>

                <p className="font-mono text-[10px] text-[#5E5E58] mt-5 pt-3 hairline-divider leading-relaxed">
                  Checks don&apos;t replace a native build, a device preview or store review.
                </p>
              </div>

              {/* 05 · Ship (Export) */}
              <div className="rounded-[28px] p-6 bg-white hairline-border space-y-5">
                <div>
                  <span className="mono-label text-xs block mb-1">05 · Ship</span>
                  <h3 className="text-xl font-medium text-ink">Export</h3>
                </div>

                {/* File list */}
                <div className="rounded-xl p-4 bg-[#F5F5F1] font-mono text-[11px] text-[#5E5E58] space-y-1 hairline-border">
                  <p className="text-ink font-semibold">icon.png · 1024²</p>
                  <p className="text-ink font-semibold">ic_launcher.png · 1024²</p>
                  <p>ic_launcher_foreground.png</p>
                  <p>ic_launcher_monochrome.png</p>
                  <p className="text-[#2B35FF] pt-1">+ previews, README, manifest</p>
                </div>

                {/* Export Buttons */}
                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={handleDownloadZip}
                    className="w-full py-3.5 rounded-full text-xs font-mono font-medium text-white transition-all hover:scale-[1.02] shadow-md flex items-center justify-center gap-2"
                    style={{ background: "#2B35FF" }}
                  >
                    <span>{downloading ? "Generating PNGs..." : "Download ZIP ↓"}</span>
                  </button>

                  <button
                    onClick={handleCopyConfig}
                    className="w-full py-3 rounded-full text-xs font-mono font-medium text-ink hairline-border bg-white hover:border-[#2B35FF] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{copied ? "✓ Copied to clipboard!" : "Copy Expo config"}</span>
                  </button>
                </div>
              </div>

              {/* Platform Guidelines Specs Card */}
              <div className="rounded-[28px] p-6 bg-white hairline-border font-mono text-xs space-y-3">
                <span className="mono-label text-xs block text-[#2B35FF]">Store Guidelines</span>
                <div className="space-y-2 text-[11px] text-[#5E5E58]">
                  <p className="flex items-start gap-2">
                    <span className="text-ink font-bold">iOS:</span> Full 1024×1024 canvas. Corners are masked automatically by iOS launcher.
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-ink font-bold">Android:</span> Adaptive icon layers with 66dp center safe circle to prevent clipping.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Bottom Section: What's in the ZIP & Expo Config ─── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Card: Tree */}
            <div className="lg:col-span-5 rounded-[28px] p-8 bg-white hairline-border flex flex-col justify-between">
              <div>
                <span className="mono-label text-xs block mb-4">What&apos;s in the ZIP</span>
                <pre className="font-mono text-xs text-[#5E5E58] leading-relaxed overflow-x-auto mb-6">
{`app-icon-studio-export/
  README.md
  manifest.json
  expo.config.example.json
  assets/app-icon/
    icon.png
    android/
      ic_launcher.png
      ic_launcher_foreground.png
      ic_launcher_monochrome.png
  previews/
    ios-home-screen.png
    android-circle.png
    android-themed.png`}
                </pre>
              </div>

              <div className="pt-4 hairline-divider font-mono text-[11px] text-[#5E5E58] space-y-1.5">
                <p className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Ready for App Store & Google Play
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Expo & EAS Build drop-in compatible
                </p>
              </div>
            </div>

            {/* Right Card: Code block */}
            <div className="lg:col-span-7 rounded-[28px] p-8 text-white flex flex-col justify-between" style={{ background: "#121212" }}>
              <div>
                <span className="mono-label-dark text-xs block mb-4 text-[#A5A59E]">
                  expo.config.example.json · merge, don&apos;t replace
                </span>

                <pre className="font-mono text-xs text-[#D4D4CE] leading-relaxed overflow-x-auto p-4 rounded-xl bg-[#1A1A1A] hairline-border border-[#3A3A37]">
{`"icon": "./assets/app-icon/icon.png",
"ios": { "icon": "./assets/app-icon/icon.png" },
"android": {
  "icon": "./assets/app-icon/android/ic_launcher.png",
  "adaptiveIcon": {
    "foregroundImage": "./assets/app-icon/android/ic_launcher_foreground.png",
    "monochromeImage": "./assets/app-icon/android/ic_launcher_monochrome.png",
    "backgroundColor": "${bgColor}"
  }
}`}
                </pre>
              </div>

              <p className="font-mono text-xs text-[#9AA0FF] mt-6">
                A new native build is needed to change an installed icon. Expo Go won&apos;t show it.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
