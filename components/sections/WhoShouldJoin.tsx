"use client";

/* ============================================================
   WhoShouldJoin — Target audience personas grid
   Asymmetric layout with role-specific accent colors
   and benefit lists.
   ============================================================ */

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { audiencePersonas } from "@/data/content";
import { HiOutlineCheckCircle } from "react-icons/hi2";

export default function WhoShouldJoin() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/20 to-navy-950 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Who Should Join?"
          highlight="Who"
          subtitle="Designed for leaders and teams driving organizational transformation at every level."
        />

        {/* Asymmetric grid: 2 cols on desktop with varied heights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {audiencePersonas.map((persona, i) => {
            const Icon = persona.icon;
            return (
              <ScrollReveal
                key={persona.role}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={i * 0.1}
              >
                <div className="glass-card gradient-border rounded-2xl p-8 h-full group transition-all duration-400">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className={`flex-shrink-0 w-14 h-14 rounded-xl bg-${persona.accentColor}/10 text-${persona.accentColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-100 tracking-tight">
                        {persona.role}
                      </h3>
                      <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                        {persona.description}
                      </p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <ul className="space-y-3 mt-6">
                    {persona.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-slate-300"
                      >
                        <HiOutlineCheckCircle
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 text-${persona.accentColor}`}
                        />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
