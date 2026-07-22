"use client";

/* ============================================================
   CATFramework — Visual 3-step methodology display
   C-A-T: Calibrate → Architect → Transform
   Connected steps with animated path and scroll-reveal.
   ============================================================ */

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { catSteps } from "@/data/content";

export default function CATFramework() {
  return (
    <section id="cat" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="The CAT Framework"
          highlight="CAT"
          subtitle="Our proven three-step methodology for learning excellence — from analysis to transformation."
        />

        {/* ── Desktop: Horizontal connected steps ──────────── */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-20 left-[16%] right-[16%] h-px bg-gradient-to-r from-accent-cyan/40 via-accent-blue/40 to-accent-emerald/40" />

            <div className="grid grid-cols-3 gap-8">
              {catSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <ScrollReveal
                    key={step.title}
                    direction="up"
                    delay={i * 0.2}
                  >
                    <div className="text-center group">
                      {/* Step number circle */}
                      <div className="relative inline-flex items-center justify-center mb-8">
                        {/* Outer glow ring */}
                        <div
                          className={`absolute w-20 h-20 rounded-full bg-${step.accentColor}/5 group-hover:bg-${step.accentColor}/10 transition-colors duration-300`}
                        />
                        {/* Main circle */}
                        <div
                          className={`relative w-16 h-16 rounded-full bg-navy-900 border-2 border-${step.accentColor}/30 flex items-center justify-center group-hover:border-${step.accentColor}/60 transition-colors duration-300`}
                        >
                          <span
                            className={`text-2xl font-bold text-${step.accentColor}`}
                          >
                            {step.letter}
                          </span>
                        </div>
                      </div>

                      {/* Card */}
                      <div className="glass-card rounded-2xl p-8 h-full">
                        <div
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-${step.accentColor}/10 text-${step.accentColor}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>

                        <h3 className="text-xl font-semibold text-slate-100 mb-3">
                          {step.title}
                        </h3>

                        <p className="text-slate-400 text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Mobile: Vertical steps with left line ───────── */}
        <div className="lg:hidden relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-accent-cyan/40 via-accent-blue/40 to-accent-emerald/40" />

          <div className="space-y-8">
            {catSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <ScrollReveal
                  key={step.title}
                  direction="left"
                  delay={i * 0.15}
                >
                  <div className="flex gap-6 items-start">
                    {/* Step indicator */}
                    <div
                      className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-navy-900 border-2 border-${step.accentColor}/30 flex items-center justify-center`}
                    >
                      <span
                        className={`text-lg font-bold text-${step.accentColor}`}
                      >
                        {step.letter}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="glass-card rounded-2xl p-6 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-lg bg-${step.accentColor}/10 text-${step.accentColor} flex items-center justify-center`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-100">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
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
