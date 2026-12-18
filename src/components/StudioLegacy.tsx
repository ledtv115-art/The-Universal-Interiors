import Image from "next/image";
import { STUDIO_INFO } from "@/data/studio";

const CORE_PILLARS = [
  "INTERIOR ARCHITECTURE",
  "RESIDENTIAL & COMMERCIAL",
  "20 YEARS EXECUTION",
];

const METRICS = [
  { value: "20+", label: "Years In Business", note: "Design & site execution since 2006" },
  { value: "14", label: "Core Disciplines", note: "From room planning to final decor" },
  { value: "360°", label: "Turnkey Craft", note: "Residential & commercial interiors" },
];

export default function StudioLegacy() {
  return (
    <section
      id="studio"
      className="border-b border-[#161514]/10 bg-[#FFFFFF] py-20 lg:py-28 arch-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Aalto-Inspired "HI / CHECK OUT OUR SERVICES" Intro Band */}
        <div className="mb-16 grid grid-cols-1 items-center gap-12 border-b border-[#161514]/10 pb-16 lg:grid-cols-12">
          {/* Framed Square Monogram Box with Diagonal Hatch Corners (matching user's Aalto reference) */}
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="relative p-6">
              <div className="arch-hatch-pattern absolute left-0 top-0 h-24 w-24" />
              <div className="arch-hatch-pattern absolute bottom-0 right-0 h-24 w-24" />
              <div className="relative flex h-44 w-44 items-center justify-center border-[6px] border-[#1D1C1A] bg-[#FFFFFF] sm:h-52 sm:w-52">
                <span className="font-display-cond text-6xl font-normal tracking-tight text-[#1D1C1A] sm:text-7xl">
                  20+
                </span>
              </div>
            </div>
          </div>

          {/* Right Condensed Uppercase Headline & Divided Pillars */}
          <div className="lg:col-span-8">
            <h2 className="font-display-cond text-4xl font-bold uppercase leading-[1.02] tracking-tight text-[#1D1C1A] sm:text-5xl">
              Check Out <br />
              Our Craft &amp; Legacy
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
              {CORE_PILLARS.map((pillar) => (
                <div
                  key={pillar}
                  className="border-l-2 border-[#161514]/20 pl-4 sm:pr-6"
                >
                  <span className="font-display-cond text-sm font-bold uppercase tracking-[0.06em] text-[#1D1C1A]">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Asymmetric Studio Story & Dual Visuals */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8">
                <div className="relative aspect-[4/5] overflow-hidden border border-[#161514]/15 bg-[#EFEDE9]">
                  <Image
                    src="/images/dining-foyer.jpg"
                    alt="Bespoke dining room and architectural pivot door design by The Universal Interiors"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 70vw, 35vw"
                  />
                </div>
              </div>
              <div className="col-span-4 flex flex-col justify-between pt-10">
                <div className="border-l-2 border-[#1D1C1A] pl-4">
                  <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.2em] text-[#9C7E54]">
                    Heritage
                  </span>
                  <p className="font-display-cond mt-1 text-3xl font-bold uppercase text-[#1D1C1A]">
                    20 Years
                  </p>
                  <p className="font-body-clean mt-1 text-xs leading-relaxed text-[#5C5954]">
                    Trusted across Ludhiana &amp; Punjab for enduring spatial craft.
                  </p>
                </div>
                <div className="relative mt-6 aspect-[4/4] overflow-hidden border border-[#161514]/15 bg-[#EFEDE9]">
                  <Image
                    src="/images/studio-materials.jpg"
                    alt="Material board with travertine stone, fluted oak, bronze hardware, and architectural blueprints"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 35vw, 18vw"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-[2px] w-8 bg-[#1D1C1A]" />
              <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#9C7E54]">
                About {STUDIO_INFO.name}
              </span>
            </div>

            <h3 className="font-display-cond text-3xl font-bold uppercase leading-[1.06] text-[#1D1C1A] sm:text-4xl">
              Two Decades Of Designing Spaces Built With Architectural Precision.
            </h3>

            <p className="font-body-clean mt-6 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              For over 20 years, <strong className="font-semibold text-[#1D1C1A]">{STUDIO_INFO.name}</strong> has
              shaped residences, executive offices, and commercial landmarks from our studio in{" "}
              <span className="text-[#1D1C1A]">Gobind Nagar, Krishna Nagar, Ludhiana</span>. Inspired by
              architectural clarity rather than fleeting trends, we unite structural room planning with tactile
              finishes—honest timber, natural stone flooring, custom doors, precision wardrobes, and curated lighting.
            </p>

            <p className="font-body-clean mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              Whether reimagining a single living room or delivering full interior architectural design for a
              commercial flagship, our twenty-year workshop network ensures drawings translate seamlessly to reality.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#161514]/15 pt-8 sm:grid-cols-3">
              {METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display-cond text-4xl font-bold uppercase text-[#1D1C1A]">
                    {metric.value}
                  </div>
                  <div className="font-display-cond mt-1 text-xs font-bold uppercase tracking-[0.16em] text-[#9C7E54]">
                    {metric.label}
                  </div>
                  <p className="font-body-clean mt-1 text-xs leading-relaxed text-[#5C5954]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
