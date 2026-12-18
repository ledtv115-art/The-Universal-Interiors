import { PROCESS_STEPS, STUDIO_INFO } from "@/data/studio";

const MATERIAL_PALETTE = [
  { name: "Roman Travertine", tone: "#D8CFC0", note: "Honed wall cladding & hearth stone" },
  { name: "Fluted White Oak", tone: "#9F7E5C", note: "Bespoke doors & wardrobe joinery" },
  { name: "Mineral Limewash", tone: "#EAE5DC", note: "Breathable matte interior painting" },
  { name: "Architectural Bronze", tone: "#3A332B", note: "Window frames & custom hardware" },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-white/10 bg-[#151413] py-20 text-white lg:py-28 arch-grid-lines-dark"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#C4A97D]" />
              <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#C4A97D]">
                Studio Methodology
              </span>
            </div>
            <h2 className="font-display-cond text-4xl font-bold uppercase leading-[1.02] text-white sm:text-5xl">
              From First Floor Plan To{" "}
              <span className="text-[#C4A97D]">Final Object.</span>
            </h2>
          </div>

          <div className="flex items-end lg:col-span-6">
            <p className="font-body-clean text-sm leading-relaxed text-white/70 sm:text-base">
              Twenty years in business has taught us that great interiors rely equally on architectural
              rigor and disciplined site execution. Every {STUDIO_INFO.name} commission follows four
              transparent phases.
            </p>
          </div>
        </div>

        {/* 4-Step Architectural Process */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-t-2 border-white/20 pt-6"
            >
              <span className="font-display-cond text-xs font-bold uppercase tracking-[0.2em] text-[#C4A97D]">
                Phase {item.step}
              </span>
              <h3 className="font-display-cond mt-3 text-2xl font-bold uppercase text-white">
                {item.title}
              </h3>
              <p className="font-body-clean mt-3 text-sm leading-relaxed text-white/65">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Materiality Swatch Strip */}
        <div className="mt-16 border border-white/15 bg-[#1F1D1A] p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#C4A97D]">
              Signature Material &amp; Finish Palette
            </span>
            <span className="font-display-cond text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              Curated At Our Gobind Nagar Studio, Ludhiana
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MATERIAL_PALETTE.map((swatch) => (
              <div
                key={swatch.name}
                className="flex items-center gap-4 border border-white/10 bg-[#151413]/75 p-4"
              >
                <div
                  className="h-12 w-12 shrink-0 border border-white/20"
                  style={{ backgroundColor: swatch.tone }}
                  aria-hidden="true"
                />
                <div>
                  <div className="font-display-cond text-base font-bold uppercase tracking-wide text-white">
                    {swatch.name}
                  </div>
                  <div className="font-body-clean mt-0.5 text-xs text-white/60">
                    {swatch.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
