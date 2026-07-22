"use client";

/* ============================================================
   AccredianEdge — "The Accredian Edge" feature showcase
   Asymmetric 2×2 CSS Grid with glassmorphism cards.
   First card spans 2 columns for visual hierarchy.
   ============================================================ */

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { edgeFeatures } from "@/data/content";

export default function AccredianEdge() {
  return (
    <section id="edge" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="The Accredian Edge"
          highlight="Accredian Edge"
          subtitle="What makes our enterprise programs categorically different from generic corporate training."
        />

        {/* ── Asymmetric CSS Grid ──────────────────────────── */}
        <div
          className="grid gap-6"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {/* Desktop: explicit grid with first card spanning 2 cols */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:grid-rows-2 gap-6">
            {edgeFeatures.map((feature, i) => {
              const Icon = feature.icon;
              const isLarge = i === 0;

              return (
                <ScrollReveal
                  key={feature.title}
                  direction="up"
                  delay={i * 0.12}
                  className={isLarge ? "lg:col-span-2 lg:row-span-1" : ""}
                >
                  <div className="glass-card gradient-border rounded-2xl p-8 h-full group transition-all duration-400">
                    {/* Icon with accent glow */}
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110 bg-${feature.accentColor}/10 text-${feature.accentColor}`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 className="text-xl font-semibold text-slate-100 mb-3 tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="text-slate-400 leading-relaxed text-sm">
                      {feature.description}
                    </p>

                    {/* Subtle accent line at bottom */}
                    <div
                      className={`mt-6 h-0.5 w-12 rounded-full bg-${feature.accentColor}/30 group-hover:w-20 transition-all duration-500`}
                    />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Mobile: single column stack */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
            {edgeFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <ScrollReveal key={feature.title} direction="up" delay={i * 0.1}>
                  <div className="glass-card gradient-border rounded-2xl p-6 h-full group">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-${feature.accentColor}/10 text-${feature.accentColor}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
