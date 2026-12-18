"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES, STUDIO_INFO } from "@/data/studio";

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#181715] pt-24 text-white"
    >
      {/* Full-Bleed Highlighted HD Architectural Background (All 3 Slides) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={`${STUDIO_INFO.name} — ${slide.projectTag}`}
              fill
              priority={idx === 0}
              quality={100}
              className={`object-cover object-center brightness-[1.06] contrast-[1.03] saturate-[1.06] ${
                idx === activeIndex ? "animate-subtle-zoom" : ""
              }`}
              sizes="100vw"
            />
          </div>
        ))}

        {/* Aalto-Style Left Frosted Glass Pane (keeps right 58% HD image brightly highlighted) */}
        <div className="absolute inset-y-0 left-0 w-full bg-[#1C1B19]/30 backdrop-blur-[1px] lg:w-[44%] lg:border-r lg:border-white/25" />

        {/* Subtle Top Header Legibility Fade & Light Left-Side Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141312]/55 via-[#141312]/15 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#141312]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141312]/65 to-transparent" />

        {/* Subtle Architectural Blueprint Linework in Bottom-Left (Aalto Aesthetic) */}
        <svg
          className="absolute bottom-20 left-0 h-72 w-72 opacity-20 lg:h-96 lg:w-96"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <rect x="24" y="80" width="180" height="190" stroke="white" strokeWidth="1" />
          <rect x="52" y="108" width="84" height="90" stroke="white" strokeWidth="0.8" />
          <line x1="24" y1="198" x2="240" y2="198" stroke="white" strokeWidth="0.8" />
          <line x1="136" y1="60" x2="136" y2="280" stroke="white" strokeWidth="0.8" />
          <path d="M136 150 A44 44 0 0 1 180 194" stroke="white" strokeWidth="0.8" />
          <circle cx="80" cy="235" r="22" stroke="white" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-12 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Vertical Slide Indicator (Aalto Signature) */}
          <div className="hidden flex-col items-center gap-3 lg:col-span-1 lg:flex">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show slide ${slide.index}: ${slide.projectTag}`}
                  className="py-1"
                >
                  <span
                    className={`block transition-all duration-300 ${
                      isActive
                        ? "h-8 w-[3px] bg-white"
                        : "h-4 w-[1px] bg-white/55 hover:bg-white"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Center-Left Architectural Grid Frame + Headline (Aalto Hero Style) */}
          <div className="lg:col-span-8">
            <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-start sm:gap-0">
              {/* Dark Translucent Accent Tag ("20 YEARS EXCELLENCE") */}
              <div className="shrink-0 bg-[#1B1A18]/80 px-5 py-3 text-right backdrop-blur-sm sm:mt-4">
                <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.18em] text-white">
                  20 Years Excellence
                </span>
                <span className="font-display-cond block text-[11px] font-medium uppercase tracking-[0.2em] text-[#E4D7C3]">
                  Est. {STUDIO_INFO.foundedYear} · Ludhiana
                </span>
              </div>

              {/* Aalto-Inspired White Architectural Frame Grid */}
              <div className="w-full max-w-[490px] border-[4px] border-white bg-[#121110]/15 backdrop-blur-[1px]">
                <div className="border-b-[3px] border-white p-6 sm:p-8">
                  <span className="font-display-cond block text-xs font-semibold uppercase tracking-[0.22em] text-[#F5EFE6]">
                    {currentSlide.eyebrow}
                  </span>
                  <h1 className="font-display-cond mt-2 text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white drop-shadow-sm sm:text-6xl">
                    The Universal <br />
                    Interiors.
                  </h1>
                </div>

                {/* Architectural Grid Sub-Cells */}
                <div className="grid grid-cols-12">
                  <div className="col-span-4 border-r-[3px] border-white">
                    <div className="border-b-[3px] border-white px-4 py-3">
                      <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.14em] text-white">
                        20+ YRS
                      </span>
                    </div>
                    <div className="px-4 py-3">
                      <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.14em] text-[#E4D7C3]">
                        14 SERVICES
                      </span>
                    </div>
                  </div>

                  <div className="col-span-8 flex flex-col justify-between p-4">
                    <span className="font-display-cond text-base font-bold uppercase tracking-[0.08em] text-white">
                      {currentSlide.headline} {currentSlide.accentWord}
                    </span>
                    <span className="font-body-clean mt-1 text-xs leading-snug text-white/90">
                      {currentSlide.projectTag}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 border-2 border-white bg-white px-7 py-3.5 font-display-cond text-sm font-bold uppercase tracking-[0.18em] text-[#151413] transition-colors duration-300 hover:border-[#C4A97D] hover:bg-[#C4A97D]"
              >
                Explore 14 Services
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2.5 border-2 border-white bg-[#151413]/40 px-7 py-3.5 font-display-cond text-sm font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-[#151413]"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slide Switcher Bar (All 3 HD Slides) */}
      <div className="relative z-10 border-t border-white/25 bg-[#121110]/55 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/20 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center justify-between px-2 py-4 text-left transition-colors sm:px-5 ${
                  isActive ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="min-w-0 pr-3">
                  <span className="font-display-cond block text-[11px] font-bold uppercase tracking-[0.2em] text-[#E4D7C3]">
                    {slide.index} · Featured Space
                  </span>
                  <span className="font-display-cond block truncate text-base font-bold uppercase tracking-wide">
                    {slide.projectTag}
                  </span>
                </div>
                <span
                  className={`h-2.5 w-2.5 shrink-0 ${
                    isActive ? "bg-white" : "bg-white/30"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
