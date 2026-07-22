"use client";

/* ============================================================
   Stats — Horizontal metrics bar with animated counters
   Glassmorphism card treatment, staggered entrance on scroll.
   ============================================================ */

import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { stats } from "@/data/content";

export default function Stats() {
  return (
    <section id="stats" className="relative py-20">
      {/* Top divider */}
      <div className="section-divider" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal
                key={stat.label}
                direction="up"
                delay={i * 0.1}
                className="group"
              >
                <div className="glass-card rounded-2xl p-6 lg:p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/5">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-cyan/10 text-accent-cyan mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Counter */}
                  <div className="text-3xl lg:text-4xl font-bold text-slate-100 tracking-tight">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={2 + i * 0.2}
                    />
                  </div>

                  {/* Label */}
                  <p className="mt-2 text-sm text-slate-400 font-medium">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="section-divider" />
    </section>
  );
}
