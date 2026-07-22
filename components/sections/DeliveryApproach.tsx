"use client";

/* ============================================================
   DeliveryApproach — "How It Works" process timeline
   4 steps with animated connecting line and staggered reveal.
   ============================================================ */

import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { deliverySteps } from "@/data/content";

export default function DeliveryApproach() {
  return (
    <section id="delivery" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="How It Works"
          highlight="Works"
          subtitle="A streamlined four-phase process from discovery to measurable business outcomes."
        />

        {/* ── Desktop: Horizontal timeline ─────────────────── */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting gradient line */}
            <div className="absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-accent-cyan/30 via-accent-blue/30 to-accent-emerald/30" />

            <div className="grid grid-cols-4 gap-6">
              {deliverySteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <ScrollReveal key={step.title} direction="up" delay={i * 0.15}>
                    <div className="text-center group">
                      {/* Step number */}
                      <div className="relative inline-flex items-center justify-center mb-8">
                        <div className="w-14 h-14 rounded-full bg-navy-900 border-2 border-accent-cyan/20 flex items-center justify-center group-hover:border-accent-cyan/50 transition-colors duration-300">
                          <span className="text-lg font-bold gradient-text">
                            {String(step.step).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {/* Card */}
                      <div className="glass-card rounded-2xl p-6">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent-cyan/10 text-accent-cyan mb-4 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-100 mb-2">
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

        {/* ── Mobile: Vertical timeline ────────────────────── */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-accent-cyan/30 to-accent-emerald/30" />

          <div className="space-y-8">
            {deliverySteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.title} direction="left" delay={i * 0.12}>
                  <div className="flex gap-6 items-start">
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-navy-900 border-2 border-accent-cyan/20 flex items-center justify-center">
                      <span className="text-sm font-bold gradient-text">
                        {String(step.step).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="glass-card rounded-2xl p-6 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-cyan/10 text-accent-cyan flex items-center justify-center">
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
