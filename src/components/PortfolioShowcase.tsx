"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "@/data/studio";

const FILTERS = ["All", "Residential", "Commercial", "Millwork & Architecture"] as const;

export default function PortfolioShowcase() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleProjects =
    activeFilter === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="portfolio"
      className="border-b border-[#161514]/10 bg-[#F8F7F5] py-20 lg:py-28 arch-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header + Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#161514]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#1D1C1A]" />
              <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#9C7E54]">
                Selected Works · Aalto &amp; Ratio Ethos
              </span>
            </div>
            <h2 className="font-display-cond text-4xl font-bold uppercase tracking-tight text-[#1D1C1A] sm:text-5xl">
              Architectural Portfolio
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`border px-4 py-2 font-display-cond text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                    isSelected
                      ? "border-[#1D1C1A] bg-[#1D1C1A] text-white"
                      : "border-[#161514]/20 bg-white text-[#5C5954] hover:border-[#1D1C1A] hover:text-[#1D1C1A]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer ${
                index % 2 === 1 ? "md:mt-12" : ""
              }`}
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#161514]/15 bg-[#EFEDE9]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute left-4 top-4 border border-white/30 bg-[#151413]/80 px-3 py-1 font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {project.index} · {project.category}
                </div>
                <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center border border-white/40 bg-[#151413]/85 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#161514]/12 pb-5">
                <div>
                  <h3 className="font-display-cond text-2xl font-bold uppercase tracking-tight text-[#1D1C1A] transition-colors group-hover:text-[#9C7E54] sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="font-body-clean mt-2 max-w-lg text-sm leading-relaxed text-[#5C5954]">
                    {project.summary}
                  </p>
                </div>
                <div className="shrink-0 text-right font-display-cond text-xs font-bold uppercase tracking-[0.14em] text-[#8A867F]">
                  <div>{project.area}</div>
                  <div className="mt-1 text-[#5C5954]">{project.year}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151413]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#161514]/20 bg-[#FFFFFF]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#161514]/20 bg-[#FFFFFF] text-[#1D1C1A] hover:bg-[#1D1C1A] hover:text-white"
              aria-label="Close project details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-[#EFEDE9]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
                sizes="900px"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-[#9C7E54]">
                <span>Project {selectedProject.index}</span>
                <span>·</span>
                <span>{selectedProject.location}</span>
                <span>·</span>
                <span>{selectedProject.area}</span>
              </div>

              <h3 className="font-display-cond mt-3 text-3xl font-bold uppercase text-[#1D1C1A] sm:text-4xl">
                {selectedProject.title}
              </h3>

              <p className="font-body-clean mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#161514]/15 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-[#1D1C1A]">
                    Disciplines Executed
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.servicesUsed.map((service) => (
                      <li
                        key={service}
                        className="font-body-clean flex items-center gap-2 text-sm text-[#5C5954]"
                      >
                        <Check className="h-3.5 w-3.5 text-[#9C7E54]" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-[#1D1C1A]">
                    Material Specification
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.materials.map((mat) => (
                      <span
                        key={mat}
                        className="border border-[#161514]/15 bg-[#F8F7F5] px-3 py-1.5 font-display-cond text-xs font-semibold uppercase tracking-wide text-[#1D1C1A]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
