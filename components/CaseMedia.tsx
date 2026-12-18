"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseAsset, CaseStudy } from "@/content/site";
import { SpecPhoneMockup } from "@/components/Hero";

export function collectCaseAssets(caseItem: CaseStudy): CaseAsset[] {
  const list: CaseAsset[] = [];
  if (caseItem.banner) list.push(caseItem.banner);
  if (caseItem.icon) {
    list.push({
      src: caseItem.icon.src,
      title: `${caseItem.title} app icon`,
      caption: caseItem.icon.caption ?? `${caseItem.title} launcher and store app icon.`,
      alt: caseItem.icon.alt,
    });
  }
  if (caseItem.gallery) list.push(...caseItem.gallery);
  return list;
}

export function CaseIconBadge({
  icon,
  sizeClass = "w-12 h-12 rounded-[14px]",
}: {
  icon: NonNullable<CaseStudy["icon"]>;
  sizeClass?: string;
}) {
  return (
    <div
      className={`${sizeClass} overflow-hidden shrink-0 flex items-center justify-center ${
        icon.padded ? "bg-white hairline-border shadow-sm" : "bg-transparent shadow-sm"
      }`}
    >
      <Image width={320} height={320} sizes="(max-width: 767px) 128px, 276px"
        src={icon.src}
        alt={icon.alt}
        className={
          icon.padded
            ? "w-full h-full object-cover scale-[1.24] -translate-y-[2.5%]"
            : "w-full h-full object-cover"
        }
      />
    </div>
  );
}

type CaseVisualPanelProps = {
  caseItem: CaseStudy;
  showSwitcher?: boolean;
  onSelectAsset?: (asset: CaseAsset) => void;
};

export function CaseVisualPanel({ caseItem, showSwitcher = true, onSelectAsset }: CaseVisualPanelProps) {
  const slides = caseItem.gallery ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) {
    if (caseItem.icon) {
      const iconAsset: CaseAsset = {
        src: caseItem.icon.src,
        title: `${caseItem.title} app icon`,
        caption: caseItem.icon.caption ?? `${caseItem.title} launcher and store app icon.`,
        alt: caseItem.icon.alt,
      };
      return (
        <div className="w-full flex flex-col items-center">
          <div className="relative w-full max-w-[276px] aspect-square rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(18,18,18,0.16)] border border-white/70 bg-white">
            {onSelectAsset ? (
              <button
                type="button"
                onClick={() => onSelectAsset(iconAsset)}
                aria-label={`View ${caseItem.title} key art full screen`}
                className="group relative block w-full h-full text-left"
              >
                <Image width={320} height={320} sizes="(max-width: 767px) 128px, 276px"
                  src={caseItem.icon.src}
                  alt={caseItem.icon.alt}
                  className={
                    caseItem.icon.padded
                      ? "w-full h-full object-cover scale-[1.24] -translate-y-[2.5%] transition-transform duration-300 group-hover:scale-[1.26]"
                      : "w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  }
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-[#121212]/80 px-3 py-1 font-mono text-[11px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  Expand
                </span>
              </button>
            ) : (
              <Image width={320} height={320} sizes="(max-width: 767px) 128px, 276px"
                src={caseItem.icon.src}
                alt={caseItem.icon.alt}
                className={
                  caseItem.icon.padded
                    ? "w-full h-full object-cover scale-[1.24] -translate-y-[2.5%]"
                    : "w-full h-full object-cover"
                }
              />
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="scale-90 sm:scale-100">
        <SpecPhoneMockup screen="design" />
      </div>
    );
  }

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="relative w-full max-w-[276px] aspect-[9/16] rounded-[26px] overflow-hidden shadow-[0_24px_60px_rgba(18,18,18,0.14)] border border-white/70 bg-white/60">
        {onSelectAsset ? (
          <button
            type="button"
            onClick={() => onSelectAsset(activeSlide)}
            aria-label={`View ${activeSlide.title} full screen`}
            className="group relative block w-full h-full text-left"
          >
            <Image width={540} height={960} sizes="(max-width: 767px) 70vw, 276px"
              src={activeSlide.src}
              alt={activeSlide.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-[#121212]/80 px-3 py-1 font-mono text-[11px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              Expand
            </span>
          </button>
        ) : (
          <Image width={540} height={960} sizes="(max-width: 767px) 70vw, 276px"
            src={activeSlide.src}
            alt={activeSlide.alt}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Screen switcher (hidden when the full screen hierarchy is already shown below) */}
      {showSwitcher && (
        <div className="w-full max-w-[340px] flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label={`${caseItem.title} screen preview`}>
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[36px] px-3 py-1 rounded-full font-mono text-[11px] transition-all border ${
                  isActive
                    ? "bg-[#121212] text-white border-[#121212]"
                    : "bg-white/85 text-[#5E5E58] border-[#D9D9D2] hover:border-[#2B35FF] hover:text-[#2B35FF]"
                }`}
              >
                {slide.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

type CaseAssetGalleryProps = {
  caseItem: CaseStudy;
  onSelectAsset: (asset: CaseAsset) => void;
};

export function CaseAssetGallery({ caseItem, onSelectAsset }: CaseAssetGalleryProps) {
  const hasBannerOrIcon = Boolean(caseItem.banner || caseItem.icon);
  const screens = caseItem.gallery ?? [];

  if (!hasBannerOrIcon && screens.length === 0) return null;

  return (
    <div className="lg:col-span-12 hairline-divider pt-10 mt-2 space-y-10">
      {hasBannerOrIcon && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-lg font-medium text-ink">Brand &amp; store assets</h3>
            <span className="mono-label text-[12px]">Icon · Feature graphic</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {caseItem.banner && (
              <button
                type="button"
                onClick={() => onSelectAsset(caseItem.banner!)}
                aria-label={`View ${caseItem.banner.title} full screen`}
                className="group md:col-span-8 rounded-[24px] overflow-hidden bg-[#F5F5F1] hairline-border text-left transition-all duration-300 hover:border-[#2B35FF] flex flex-col"
              >
                <div className="w-full aspect-[1024/500] overflow-hidden bg-white/60">
                  <Image width={1024} height={500} sizes="(max-width: 767px) 90vw, (max-width: 1023px) 60vw, 850px"
                    src={caseItem.banner.src}
                    alt={caseItem.banner.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white">
                  <div>
                    <p className="text-sm font-medium text-ink">{caseItem.banner.title}</p>
                    <p className="text-xs text-[#5E5E58] mt-0.5">{caseItem.banner.caption}</p>
                  </div>
                  <span className="mono-label text-[11px] text-[#2B35FF] shrink-0">View →</span>
                </div>
              </button>
            )}

            {caseItem.icon && (
              <button
                type="button"
                onClick={() =>
                  onSelectAsset({
                    src: caseItem.icon!.src,
                    title: `${caseItem.title} app icon`,
                    caption: caseItem.icon!.caption ?? `${caseItem.title} launcher and store app icon.`,
                    alt: caseItem.icon!.alt,
                  })
                }
                aria-label={`View ${caseItem.title} app icon full screen`}
                className="group md:col-span-4 rounded-[24px] overflow-hidden bg-[#F5F5F1] hairline-border text-left transition-all duration-300 hover:border-[#2B35FF] flex flex-col justify-between"
              >
                <div className="flex-1 flex items-center justify-center p-8 bg-[#F5F5F1]">
                  <div className="transition-transform duration-300 group-hover:scale-105">
                    <CaseIconBadge
                      icon={caseItem.icon}
                      sizeClass="w-28 h-28 sm:w-32 sm:h-32 rounded-[28px]"
                    />
                  </div>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white hairline-divider">
                  <div>
                    <p className="text-sm font-medium text-ink">App icon</p>
                    <p className="text-xs text-[#5E5E58] mt-0.5">Launcher &amp; store mark</p>
                  </div>
                  <span className="mono-label text-[11px] text-[#2B35FF] shrink-0">View →</span>
                </div>
              </button>
            )}
          </div>
        </div>
      )}

      {screens.length > 0 && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h3 className="text-lg font-medium text-ink">App screens</h3>
            <span className="mono-label text-[12px]">{screens.length} screens · Click any screen to inspect</span>
          </div>

          <div
            className={`grid grid-cols-2 sm:grid-cols-3 gap-4 ${
              screens.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-6"
            }`}
          >
            {screens.map((screen, idx) => (
              <button
                key={screen.src}
                type="button"
                onClick={() => onSelectAsset(screen)}
                aria-label={`Inspect screen ${idx + 1}: ${screen.title}`}
                className="group rounded-[20px] overflow-hidden bg-[#F5F5F1] hairline-border text-left transition-all duration-300 hover:border-[#2B35FF] hover:-translate-y-0.5 flex flex-col"
              >
                <div className="w-full aspect-[9/16] overflow-hidden bg-white/60">
                  <Image width={360} height={640} sizes="(max-width: 639px) 40vw, (max-width: 1023px) 26vw, 180px"
                    src={screen.src}
                    alt={screen.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                  <span className="font-mono text-[10px] text-[#5E5E58] uppercase tracking-wider">
                    0{idx + 1}
                  </span>
                  <p className="text-[13px] font-medium text-ink mt-0.5 leading-snug">
                    {screen.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type CaseAssetLightboxProps = {
  assets: CaseAsset[];
  activeAsset: CaseAsset | null;
  onClose: () => void;
  onChange: (asset: CaseAsset) => void;
};

export function CaseAssetLightbox({ assets, activeAsset, onClose, onChange }: CaseAssetLightboxProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const isOpen = Boolean(activeAsset);
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLButtonElement>("button")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen]);
  useEffect(() => {
    if (!activeAsset) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const controls = [...(dialog.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? [])];
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
        return;
      }
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (assets.length < 2) return;
      const currentIndex = assets.findIndex((item) => item.src === activeAsset.src);
      if (currentIndex === -1) return;
      if (e.key === "ArrowRight") {
        onChange(assets[(currentIndex + 1) % assets.length]);
      } else if (e.key === "ArrowLeft") {
        onChange(assets[(currentIndex - 1 + assets.length) % assets.length]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeAsset, assets, onClose, onChange]);

  if (!activeAsset) return null;

  const currentIndex = assets.findIndex((item) => item.src === activeAsset.src);
  const hasMultiple = assets.length > 1 && currentIndex !== -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeAsset.title}
      className="fixed inset-0 z-[950] flex items-center justify-center bg-[#121212]/80 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        ref={dialog}
        className="relative w-full max-w-4xl max-h-[90vh] rounded-[28px] bg-white hairline-border p-4 sm:p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-base font-medium text-ink">{activeAsset.title}</p>
            <p className="text-sm text-[#5E5E58]">{activeAsset.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="min-w-[44px] min-h-[44px] rounded-full hairline-border bg-[#F5F5F1] px-4 text-sm font-mono text-ink hover:border-[#2B35FF] hover:text-[#2B35FF] transition-colors shrink-0"
          >
            Close ✕
          </button>
        </div>

        <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-[20px] bg-[#F5F5F1] p-3 sm:p-5 overflow-hidden">
          <img decoding="async"
            src={activeAsset.src}
            alt={activeAsset.alt}
            className="max-h-[65vh] w-auto max-w-full object-contain rounded-[14px]"
          />
        </div>

        {hasMultiple && (
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => onChange(assets[(currentIndex - 1 + assets.length) % assets.length])}
              className="min-h-[44px] rounded-full hairline-border px-5 text-sm font-mono text-ink hover:border-[#2B35FF] hover:text-[#2B35FF] transition-colors"
            >
              ← Prev
            </button>
            <span className="font-mono text-xs text-[#5E5E58]">
              {currentIndex + 1} / {assets.length}
            </span>
            <button
              type="button"
              onClick={() => onChange(assets[(currentIndex + 1) % assets.length])}
              className="min-h-[44px] rounded-full hairline-border px-5 text-sm font-mono text-ink hover:border-[#2B35FF] hover:text-[#2B35FF] transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
