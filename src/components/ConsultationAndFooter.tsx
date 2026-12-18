"use client";

import { useState, useEffect, FormEvent } from "react";
import { MapPin, Clock, CheckCircle2, ArrowUpRight, Compass } from "lucide-react";
import { SERVICES, STUDIO_INFO } from "@/data/studio";

interface ConsultationAndFooterProps {
  selectedService: string;
}

export default function ConsultationAndFooter({
  selectedService,
}: ConsultationAndFooterProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState<"Residential" | "Commercial">("Residential");
  const [serviceInterest, setServiceInterest] = useState(
    selectedService || SERVICES[0].title
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setServiceInterest(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="border-b border-[#161514]/10 bg-[#F8F7F5] py-20 lg:py-28 arch-grid-lines"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Studio Address & Landmarks */}
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="inline-block h-[2px] w-8 bg-[#1D1C1A]" />
                <span className="font-display-cond text-xs font-bold uppercase tracking-[0.22em] text-[#9C7E54]">
                  Visit Our Ludhiana Studio
                </span>
              </div>

              <h2 className="font-display-cond text-4xl font-bold uppercase leading-[1.02] text-[#1D1C1A] sm:text-5xl">
                Begin Your Space{" "}
                <span className="text-[#9C7E54]">Consultation</span>
              </h2>

              <p className="font-body-clean mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
                Meet our principal design team to review floor plans, explore flooring and paint
                samples, and map out your residential or commercial transformation.
              </p>

              {/* Address Card */}
              <div className="mt-8 border border-[#161514]/15 bg-[#FFFFFF] p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#9C7E54]" />
                  <div>
                    <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.2em] text-[#8A867F]">
                      Studio Address
                    </span>
                    <address className="font-body-clean mt-2 not-italic text-sm leading-relaxed text-[#1D1C1A] sm:text-base">
                      <strong className="font-display-cond text-lg font-bold uppercase tracking-wide">
                        {STUDIO_INFO.name}
                      </strong>
                      <br />
                      {STUDIO_INFO.address.line1},
                      <br />
                      {STUDIO_INFO.address.line2},
                      <br />
                      {STUDIO_INFO.address.cityStatePin}
                    </address>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#161514]/10 pt-4">
                  {STUDIO_INFO.landmarks.map((landmark) => (
                    <span
                      key={landmark}
                      className="inline-flex items-center gap-1.5 border border-[#161514]/15 bg-[#F8F7F5] px-2.5 py-1 font-display-cond text-xs font-bold uppercase tracking-[0.12em] text-[#5C5954]"
                    >
                      <Compass className="h-3 w-3 text-[#9C7E54]" />
                      {landmark}
                    </span>
                  ))}
                </div>

                <div className="font-body-clean mt-5 flex items-center gap-3 border-t border-[#161514]/10 pt-4 text-xs text-[#5C5954]">
                  <Clock className="h-4 w-4 text-[#9C7E54]" />
                  <span>{STUDIO_INFO.hours}</span>
                </div>

                <a
                  href={STUDIO_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 border-2 border-[#1D1C1A] bg-transparent px-5 py-3 font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-[#1D1C1A] transition-colors hover:bg-[#1D1C1A] hover:text-white"
                >
                  Open Directions In Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Consultation Form */}
            <div className="lg:col-span-7 lg:pl-6">
              <div className="border border-[#161514]/15 bg-[#FFFFFF] p-6 sm:p-10">
                {submitted ? (
                  <div className="py-12 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#9C7E54]" />
                    <h3 className="font-display-cond mt-5 text-3xl font-bold uppercase text-[#1D1C1A]">
                      Consultation Request Recorded
                    </h3>
                    <p className="font-body-clean mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C5954]">
                      Thank you, <strong className="text-[#1D1C1A]">{name}</strong>. We have noted
                      your inquiry for <strong className="text-[#1D1C1A]">{serviceInterest}</strong>{" "}
                      ({projectType}). Visit us at Gobind Nagar, Krishna Nagar, Ludhiana or submit
                      another project note below.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setNotes("");
                      }}
                      className="mt-8 border border-[#1D1C1A] bg-[#1D1C1A] px-6 py-3 font-display-cond text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#9C7E54] hover:border-[#9C7E54]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-b border-[#161514]/10 pb-4">
                      <span className="font-display-cond text-xs font-bold uppercase tracking-[0.2em] text-[#9C7E54]">
                        Project Brief
                      </span>
                      <h3 className="font-display-cond mt-1 text-2xl font-bold uppercase text-[#1D1C1A] sm:text-3xl">
                        Request A Design &amp; Planning Session
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="font-display-cond block text-xs font-bold uppercase tracking-[0.15em] text-[#5C5954]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Harpreet Singh"
                          className="font-body-clean mt-2 w-full border border-[#161514]/20 bg-[#F8F7F5] px-4 py-3 text-sm text-[#1D1C1A] outline-none transition-colors focus:border-[#1D1C1A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="client-phone"
                          className="font-display-cond block text-xs font-bold uppercase tracking-[0.15em] text-[#5C5954]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="font-body-clean mt-2 w-full border border-[#161514]/20 bg-[#F8F7F5] px-4 py-3 text-sm text-[#1D1C1A] outline-none transition-colors focus:border-[#1D1C1A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <span className="font-display-cond block text-xs font-bold uppercase tracking-[0.15em] text-[#5C5954]">
                          Space Category
                        </span>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {(["Residential", "Commercial"] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setProjectType(type)}
                              className={`border py-3 font-display-cond text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                                projectType === type
                                  ? "border-[#1D1C1A] bg-[#1D1C1A] text-white"
                                  : "border-[#161514]/20 bg-transparent text-[#5C5954] hover:border-[#1D1C1A]"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="service-interest"
                          className="font-display-cond block text-xs font-bold uppercase tracking-[0.15em] text-[#5C5954]"
                        >
                          Primary Service
                        </label>
                        <select
                          id="service-interest"
                          value={serviceInterest}
                          onChange={(e) => setServiceInterest(e.target.value)}
                          className="font-body-clean mt-2 w-full border border-[#161514]/20 bg-[#F8F7F5] px-4 py-3 text-sm text-[#1D1C1A] outline-none transition-colors focus:border-[#1D1C1A]"
                        >
                          {SERVICES.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.number} — {service.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-notes"
                        className="font-display-cond block text-xs font-bold uppercase tracking-[0.15em] text-[#5C5954]"
                      >
                        Area &amp; Requirements
                      </label>
                      <textarea
                        id="project-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about your property location in Ludhiana, approximate area (sq. ft.), or rooms you want designed..."
                        className="font-body-clean mt-2 w-full border border-[#161514]/20 bg-[#F8F7F5] px-4 py-3 text-sm text-[#1D1C1A] outline-none transition-colors focus:border-[#1D1C1A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#1D1C1A] px-7 py-4 font-display-cond text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#9C7E54]"
                    >
                      Confirm Studio Consultation Request
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Dark Footer */}
      <footer className="bg-[#151413] py-14 text-white">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-display-cond text-3xl font-bold uppercase tracking-wide text-white">
                {STUDIO_INFO.name}
              </div>
              <p className="font-body-clean mt-3 max-w-md text-sm leading-relaxed text-white/65">
                {STUDIO_INFO.experienceLabel}. Residential, commercial, and bespoke architectural
                interiors crafted in Ludhiana, Punjab since {STUDIO_INFO.foundedYear}.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="font-display-cond text-xs font-bold uppercase tracking-[0.2em] text-[#C4A97D]">
                Studio Location
              </div>
              <p className="font-body-clean mt-3 text-sm leading-relaxed text-white/80">
                {STUDIO_INFO.address.full}
              </p>
            </div>

            <div className="lg:col-span-3">
              <div className="font-display-cond text-xs font-bold uppercase tracking-[0.2em] text-[#C4A97D]">
                Quick Navigation
              </div>
              <ul className="mt-3 space-y-2 font-display-cond text-sm font-semibold uppercase tracking-[0.12em] text-white/75">
                <li>
                  <a href="#studio" className="hover:text-[#C4A97D]">
                    Studio Heritage (20 Years)
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#C4A97D]">
                    Architectural Portfolio
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#C4A97D]">
                    All 14 Design Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#C4A97D]">
                    Book Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 font-display-cond text-xs font-semibold uppercase tracking-[0.16em] text-white/45 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {STUDIO_INFO.name} · Ludhiana, Punjab</span>
            <span>20 Years Of Interior &amp; Architectural Craft</span>
          </div>
        </div>
      </footer>
    </>
  );
}
