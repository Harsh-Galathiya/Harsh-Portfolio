"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { createIconZip, iconArtworkRect } from "@/lib/icon-export";

// Default Bolt SVG data URL
const DEFAULT_BOLT_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="56,6 20,56 46,56 42,94 80,44 52,44" fill="%23121212"/></svg>`;

type MaskType = "ios" | "circle" | "squircle" | "rounded" | "themed";
type PlatformType = "ios" | "android" | "both";

export default function AppIconStudioContent() {
  const [imageSrc, setImageSrc] = useState<string>(DEFAULT_BOLT_SVG);
  const [fileName, setFileName] = useState("bolt-sample.svg");
  const [fileDetails, setFileDetails] = useState("Built-in sample · SVG");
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
  const [studioError, setStudioError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    setImageSrc(DEFAULT_BOLT_SVG);
    setFileName("bolt-sample.svg");
    setFileDetails("Built-in sample · SVG");
    setPlatform("both");
    setPadding(7);
    setOffsetX(0);
    setOffsetY(0);
    setBgColor("#A8F56A");
    setImageFit("contain");
    setActiveMask("squircle");
    setShowSafeZone(true);
    setStudioError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const processFile = (file: File) => {
    setStudioError("");
    if (!["image/png", "image/jpeg", "image/webp", "image/svg+xml"].includes(file.type) || file.size > 10 * 1024 * 1024) {
      setStudioError("Choose a PNG, JPG, WebP or SVG image up to 10 MB.");
      return;
    }
    const sizeKb = Math.round(file.size / 1024);
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      const img = new Image();
      img.onload = () => {
        setFileName(file.name);
        setFileDetails(`${img.width} × ${img.height} · ${sizeKb} KB`);
        setImageSrc(src);
      };
      img.onerror = () => setStudioError("This image could not be opened. Try another image file.");
      img.src = src;
    };
    reader.onerror = () => setStudioError("This file could not be read. Try choosing it again.");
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
      ...(platform !== "android" ? { ios: {
        icon: "./assets/app-icon/icon.png",
      } } : {}),
      ...(platform !== "ios" ? { android: {
        icon: "./assets/app-icon/android/ic_launcher.png",
        adaptiveIcon: {
          foregroundImage: "./assets/app-icon/android/ic_launcher_foreground.png",
          monochromeImage: "./assets/app-icon/android/ic_launcher_monochrome.png",
          backgroundColor: bgColor,
        },
      } } : {}),
    },
    null,
    2
  );

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(expoConfigString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStudioError("Clipboard access is unavailable. The Expo config is included in the ZIP download.");
    }
  };

  const handleDownloadZip = async () => {
    if (downloading) return;
    setStudioError("");
    if (!/^#[0-9a-f]{6}$/i.test(bgColor)) {
      setStudioError("Use a six-digit background colour, such as #A8F56A.");
      return;
    }
    setDownloading(true);
    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Image could not be decoded"));
        img.src = imageSrc;
      });
      const rect = iconArtworkRect(img.naturalWidth, img.naturalHeight, padding, offsetX, offsetY, imageFit);
      const render = async (mode: "icon" | "foreground" | "monochrome") => {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1024;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");
        if (mode === "icon") { ctx.fillStyle = bgColor; ctx.fillRect(0, 0, 1024, 1024); }
        ctx.save();
        const inset = 1024 * padding / 100;
        ctx.beginPath();
        ctx.rect(inset + 1024 * offsetX / 100, inset + 1024 * offsetY / 100, rect.area, rect.area);
        ctx.clip();
        ctx.drawImage(img, rect.x, rect.y, rect.width, rect.height);
        ctx.restore();
        if (mode === "monochrome") { ctx.globalCompositeOperation = "source-in"; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, 1024, 1024); }
        const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("PNG export failed")), "image/png"));
        return new Uint8Array(await blob.arrayBuffer());
      };
      const icon = await render("icon");
      const files = [{ name: "assets/app-icon/icon.png", bytes: icon }];
      if (platform !== "ios") {
        files.push({ name: "assets/app-icon/android/ic_launcher.png", bytes: icon },
          { name: "assets/app-icon/android/ic_launcher_foreground.png", bytes: await render("foreground") },
          { name: "assets/app-icon/android/ic_launcher_monochrome.png", bytes: await render("monochrome") });
      }
      const encode = (text: string) => new TextEncoder().encode(text);
      files.push({ name: "expo-icon-config.json", bytes: encode(expoConfigString) },
        { name: "README.txt", bytes: encode("Copy the assets folder into your Expo project, then merge expo-icon-config.json into the expo section of app.json. All PNGs are 1024 x 1024 and are not pre-rounded. Android monochrome is derived from the source alpha: opaque artwork produces a solid shape. Review foreground placement, monochrome silhouette and launcher masks on a device before release. This export does not guarantee store approval.") },
        { name: "manifest.json", bytes: encode(JSON.stringify({ platform, size: 1024, padding, offsetX, offsetY, imageFit, background: bgColor }, null, 2)) });
      const url = URL.createObjectURL(createIconZip(files));
      const link = document.createElement("a");
      link.href = url;
      link.download = "app-icons.zip";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setStudioError("The icon files could not be exported. Try another image or reset the workbench.");
    } finally {
      setDownloading(false);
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
            <span className="font-serif italic text-accent font-normal">Your app icon, shaped.</span>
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
                {downloading ? "Exporting..." : "Download icon ZIP ↓"}
              </button>
              <Link href="/contact" className="inline-flex items-center min-h-11 px-2 text-sm font-medium text-muted hover:text-accent transition-colors">Feedback →</Link>
            </div>
          </div>
          {studioError && <p role="alert" className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">{studioError}</p>}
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
                  role="button"
                  tabIndex={0}
                  aria-label="Choose an icon image"
                  onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); fileInputRef.current?.click(); } }}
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
                      <span className="font-mono text-[10px] text-muted">PNG · JPG · WebP · SVG</span>
                      <span className="font-mono text-[10px] text-muted">Up to 10 MB</span>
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
                  Export: 1024px PNGs + Expo config in a ZIP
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
                    <label htmlFor="icon-padding" className="font-mono text-xs text-[#5E5E58]">Artwork padding</label>
                    <span className="font-mono text-xs font-bold text-ink">{padding}%</span>
                  </div>
                  <input
                    type="range"
                    id="icon-padding"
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
                    <label htmlFor="icon-horizontal" className="font-mono text-xs text-[#5E5E58]">Horizontal</label>
                    <span className="font-mono text-xs font-bold text-ink">{offsetX}</span>
                  </div>
                  <input
                    type="range"
                    id="icon-horizontal"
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
                    <label htmlFor="icon-vertical" className="font-mono text-xs text-[#5E5E58]">Vertical</label>
                    <span className="font-mono text-xs font-bold text-ink">{offsetY}</span>
                  </div>
                  <input
                    type="range"
                    id="icon-vertical"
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
                        aria-label="Choose icon background colour"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="opacity-0 w-0 h-0"
                      />
                    </label>
                    <input
                      type="text"
                      aria-label="Background hex colour"
                      maxLength={7}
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
                        transform: `translate(${offsetX}%, ${offsetY}%)`,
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
                    After · {activeMask === "ios" ? "iOS" : `Android ${activeMask}`} · dashed ring = approximate safe zone.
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
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">PRE-RELEASE REVIEW</span>
                  </div>
                </div>

                {/* Dynamic Checklist */}
                <div className="space-y-4 font-mono text-xs">
                  {/* 1 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      EXPORT
                    </span>
                    <div>
                      <p className="font-bold text-ink">Icon · 1024 × 1024</p>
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
                        Artwork box: {100 - padding * 2}%. Review important details inside the ring, especially with offsets or cover fit.
                      </p>
                    </div>
                  </div>

                  {/* 3 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      REVIEW
                    </span>
                    <div>
                      <p className="font-bold text-ink">Foreground layer</p>
                      <p className="text-[#5E5E58] text-[11px]">Source transparency is preserved. Check placement on a device.</p>
                    </div>
                  </div>

                  {/* 4 */}
                  <div className="flex items-start gap-2.5 pb-3 hairline-divider">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      REVIEW
                    </span>
                    <div>
                      <p className="font-bold text-ink">Monochrome</p>
                      <p className="text-[#5E5E58] text-[11px]">Derived from source alpha. Opaque images produce a solid shape; use transparent artwork for a silhouette.</p>
                    </div>
                  </div>

                  {/* 5 */}
                  <div className="flex items-start gap-2.5 hairline-divider pt-2">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      EXPORT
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
                  {platform !== "ios" && <><p className="text-ink font-semibold">android/ic_launcher.png · 1024²</p><p>android/ic_launcher_foreground.png</p><p>android/ic_launcher_monochrome.png</p></>}
                  <p className="text-[#2B35FF] pt-1">+ Expo config, README, manifest</p>
                </div>

                {/* Export Buttons */}
                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={handleDownloadZip}
                    disabled={downloading}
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
{`README.txt
manifest.json
expo-icon-config.json
assets/app-icon/
  icon.png${platform !== "ios" ? `
  android/
    ic_launcher.png
    ic_launcher_foreground.png
    ic_launcher_monochrome.png` : ""}`}
                </pre>
              </div>

              <div className="pt-4 hairline-divider font-mono text-[11px] text-[#5E5E58] space-y-1.5">
                <p className="flex items-center gap-2">
                  <span className="text-accent font-bold">↗</span> PNG assets ready for your native build
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-accent font-bold">↗</span> Merge the config, then review on a device
                </p>
              </div>
            </div>

            {/* Right Card: Code block */}
            <div className="lg:col-span-7 rounded-[28px] p-8 text-white flex flex-col justify-between" style={{ background: "#121212" }}>
              <div>
                <span className="mono-label-dark text-xs block mb-4 text-[#A5A59E]">
                  expo-icon-config.json · merge, don&apos;t replace
                </span>

                <pre className="font-mono text-xs text-[#D4D4CE] leading-relaxed overflow-x-auto p-4 rounded-xl bg-[#1A1A1A] hairline-border border-[#3A3A37]">
{expoConfigString}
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
