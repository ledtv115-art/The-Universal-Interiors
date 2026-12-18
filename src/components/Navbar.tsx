"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

const NAV_LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Visit Us", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#161514]/12 bg-[#FFFFFF]/95 text-[#161514] shadow-sm backdrop-blur-md"
          : "border-b border-white/15 bg-gradient-to-b from-[#121110]/70 to-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-12">
        {/* Aalto-style Architectural Framed Brand Wordmark */}
        <a href="#top" className="group flex items-center gap-3.5">
          <div
            className={`relative border-2 px-3 py-1 transition-colors duration-300 ${
              scrolled
                ? "border-[#161514] text-[#161514] group-hover:bg-[#161514] group-hover:text-white"
                : "border-white text-white group-hover:bg-white group-hover:text-[#161514]"
            }`}
          >
            <span className="font-display-cond text-xl font-bold uppercase tracking-[0.14em]">
              TUI
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display-cond text-xl font-bold uppercase tracking-[0.06em] sm:text-2xl">
              {STUDIO_INFO.name}
            </span>
            <span
              className={`font-display-cond text-[11px] font-medium uppercase tracking-[0.22em] ${
                scrolled ? "text-[#5C5954]" : "text-white/75"
              }`}
            >
              Est. {STUDIO_INFO.foundedYear} · {STUDIO_INFO.city}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-display-cond text-sm font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-70 ${
                scrolled ? "text-[#161514]" : "text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            className={`inline-flex items-center gap-2 border px-5 py-2.5 font-display-cond text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 ${
              scrolled
                ? "border-[#161514] bg-[#161514] text-white hover:bg-[#9C7E54] hover:border-[#9C7E54]"
                : "border-white bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#161514]"
            }`}
          >
            Book Consultation
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center border lg:hidden ${
            scrolled
              ? "border-[#161514]/25 text-[#161514]"
              : "border-white/35 text-white"
          }`}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#161514]/10 bg-[#FFFFFF] px-6 py-6 text-[#161514] lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#161514]/10 pb-3 font-display-cond text-base font-bold uppercase tracking-[0.16em] text-[#161514]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#161514] px-5 py-3 font-display-cond text-sm font-bold uppercase tracking-[0.18em] text-white"
            >
              Book Studio Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
