"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroShowcase from "@/components/HeroShowcase";
import StudioLegacy from "@/components/StudioLegacy";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import ServicesIndex from "@/components/ServicesIndex";
import ProcessSection from "@/components/ProcessSection";
import ConsultationAndFooter from "@/components/ConsultationAndFooter";

export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1D1C1A]">
      <Navbar />
      <main>
        <HeroShowcase />
        <StudioLegacy />
        <PortfolioShowcase />
        <ServicesIndex onSelectService={setSelectedService} />
        <ProcessSection />
        <ConsultationAndFooter selectedService={selectedService} />
      </main>
    </div>
  );
}
