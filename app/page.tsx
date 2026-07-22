/* ============================================================
   Home Page — Server Component
   Composes all sections in the correct visual order.
   Each section manages its own `'use client'` boundary.
   ============================================================ */

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Partners from "@/components/sections/Partners";
import AccredianEdge from "@/components/sections/AccredianEdge";
import DomainExpertise from "@/components/sections/DomainExpertise";
import CATFramework from "@/components/sections/CATFramework";
import CourseSegmentation from "@/components/sections/CourseSegmentation";
import DeliveryApproach from "@/components/sections/DeliveryApproach";
import WhoShouldJoin from "@/components/sections/WhoShouldJoin";
import Testimonials from "@/components/sections/Testimonials";
import LeadForm from "@/components/sections/LeadForm";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Stats />
      <Partners />
      <AccredianEdge />
      <DomainExpertise />
      <CATFramework />
      <CourseSegmentation />
      <DeliveryApproach />
      <WhoShouldJoin />
      <Testimonials />
      <LeadForm />
      <FAQ />
      <Footer />
    </main>
  );
}