"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, ServiceCategory } from "@/data/studio";

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Residential Spaces",
  "Commercial & Planning",
  "Architectural Elements & Finishes",
];

interface ServicesIndexProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function ServicesIndex({ onSelectService }: ServicesIndexProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="services"
      className="border-b border-[#161514]/10 bg-[#FFFFFF] py-20 lg:py-28 arch-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#161514]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#1D1C1A]" />
              <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#9C7E54]">
                14 Specialized Disciplines
              </span>
            </div>
            <h2 className="font-display-cond text-4xl font-bold uppercase tracking-tight text-[#1D1C1A] sm:text-5xl">
              Check Out Our Interior Services
            </h2>
            <p className="font-body-clean mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              Every discipline under one studio roof—from structural room planning and commercial interiors
              to custom doors, windows, flooring, wardrobes, painting, and final decor styling.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border px-4 py-2 font-display-cond text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? "border-[#1D1C1A] bg-[#1D1C1A] text-white"
                      : "border-[#161514]/20 bg-[#F8F7F5] text-[#5C5954] hover:border-[#1D1C1A] hover:text-[#1D1C1A]"
                  }`}
                >
                  {category === "All" ? `All (${SERVICES.length})` : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Numbered Grid */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-[#161514]/15 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between border-b border-r border-[#161514]/15 bg-[#FFFFFF] p-7 transition-colors duration-300 hover:bg-[#F8F7F5]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display-cond text-base font-bold tracking-[0.18em] text-[#9C7E54]">
                    {service.number}
                  </span>
                  <span className="font-display-cond text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A867F]">
                    {service.category}
                  </span>
                </div>

                <h3 className="font-display-cond mt-4 text-2xl font-bold uppercase tracking-tight text-[#1D1C1A] transition-colors group-hover:text-[#9C7E54] sm:text-[28px]">
                  {service.title}
                </h3>

                <p className="font-body-clean mt-3 text-sm leading-relaxed text-[#5C5954]">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-[#161514]/10 pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="font-body-clean flex items-center gap-2 text-xs text-[#5C5954]"
                    >
                      <span className="h-1.5 w-1.5 bg-[#1D1C1A]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 font-display-cond text-xs font-bold uppercase tracking-[0.16em] text-[#1D1C1A] transition-colors hover:text-[#9C7E54]"
                >
                  <span>Inquire About Service</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
