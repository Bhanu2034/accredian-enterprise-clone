"use client";

/* ============================================================
   DomainExpertise — Asymmetric CSS Grid with 5 domain cards
   First card is "featured" and spans 2 columns.
   Each card has a unique accent gradient and tags.
   ============================================================ */

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { domains } from "@/data/content";

export default function DomainExpertise() {
  return (
    <section id="domains" className="relative py-24">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/30 to-navy-950 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Domain Expertise"
          highlight="Expertise"
          subtitle="Five specialized verticals where our practitioner-led faculty delivers world-class outcomes."
        />

        {/* ── Asymmetric CSS Grid ──────────────────────────── */}
        {/* Desktop: 3-column grid with featured card spanning 2 cols */}
        <div className="hidden lg:grid lg:grid-cols-3 lg:grid-rows-2 gap-6 auto-rows-fr">
          {domains.map((domain, i) => {
            const Icon = domain.icon;
            const isFeatured = i === 0;

            return (
              <ScrollReveal
                key={domain.title}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 0.1}
                className={
                  isFeatured
                    ? "lg:col-span-2 lg:row-span-1"
                    : ""
                }
              >
                <div className="glass-card rounded-2xl p-8 h-full group relative overflow-hidden transition-all duration-400 hover:shadow-xl hover:shadow-accent-cyan/5">
                  {/* Accent gradient overlay on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-${domain.accentColor}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 bg-${domain.accentColor}/10 text-${domain.accentColor} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-semibold text-slate-100 mb-3 tracking-tight">
                      {domain.title}
                    </h3>

                    <p
                      className={`text-slate-400 leading-relaxed text-sm ${
                        isFeatured ? "max-w-lg" : ""
                      }`}
                    >
                      {domain.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-5">
                      {domain.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 text-xs font-medium rounded-full border border-${domain.accentColor}/20 text-${domain.accentColor}/80 bg-${domain.accentColor}/5`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Mobile: stacked single column with alternating sizes */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
          {domains.map((domain, i) => {
            const Icon = domain.icon;
            return (
              <ScrollReveal key={domain.title} direction="up" delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full group relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br from-${domain.accentColor}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                  />
                  <div className="relative z-10">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-${domain.accentColor}/10 text-${domain.accentColor}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100 mb-2">
                      {domain.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {domain.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {domain.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-0.5 text-xs font-medium rounded-full border border-${domain.accentColor}/20 text-${domain.accentColor}/80 bg-${domain.accentColor}/5`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
