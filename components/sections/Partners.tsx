"use client";

/* ============================================================
   Partners — Infinite marquee logo ticker
   CSS-based animation with gradient edge masks.
   Company names are styled as text logos (no images).
   ============================================================ */

import { partners } from "@/data/content";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Partners() {
  /* Double the list for seamless loop */
  const doubled = [...partners, ...partners];

  return (
    <section className="relative py-16 overflow-hidden">
      <ScrollReveal>
        <p className="text-center text-sm font-medium text-slate-500 uppercase tracking-widest mb-10">
          Trusted by industry leaders
        </p>
      </ScrollReveal>

      {/* Marquee container with gradient edge masks */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-navy-950 to-transparent pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-navy-950 to-transparent pointer-events-none" />

        {/* Scrolling track */}
        <div
          className="flex items-center gap-16 whitespace-nowrap"
          style={{ animation: "marquee 30s linear infinite" }}
        >
          {doubled.map((partner, i) => (
            <span
              key={`${partner.name}-${i}`}
              className="text-xl font-bold text-slate-500/50 hover:text-slate-300 transition-colors duration-300 cursor-default select-none tracking-wide"
            >
              {partner.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
