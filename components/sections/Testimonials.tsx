"use client";

/* ============================================================
   Testimonials — Carousel with glassmorphism quote cards
   Auto-advancing with manual controls. Star ratings
   and decorative quote marks.
   ============================================================ */

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { testimonials } from "@/data/content";
import {
  HiOutlineStar,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi2";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % total),
    [total]
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + total) % total),
    [total]
  );

  /* Auto-advance every 6 seconds */
  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="What Leaders Say"
          highlight="Leaders"
          subtitle="Hear from the executives and teams who've partnered with us."
        />

        <ScrollReveal>
          <div className="max-w-4xl mx-auto">
            {/* Card */}
            <div className="glass-card-strong rounded-3xl p-8 lg:p-12 relative overflow-hidden">
              {/* Decorative quote mark */}
              <div className="absolute top-6 left-8 text-8xl font-serif text-accent-cyan/10 leading-none select-none pointer-events-none">
                &ldquo;
              </div>

              {/* Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="relative z-10"
                >
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-6">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <HiOutlineStar
                        key={i}
                        className="w-5 h-5 text-accent-amber fill-accent-amber"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg lg:text-xl text-slate-200 leading-relaxed mb-8 font-light">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Attribution */}
                  <div className="flex items-center gap-4">
                    {/* Avatar placeholder */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center text-navy-950 font-bold text-sm">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-100">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-400">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-navy-700/30">
                {/* Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={[
                        "w-2 h-2 rounded-full transition-all duration-300 cursor-pointer",
                        i === current
                          ? "w-6 bg-accent-cyan"
                          : "bg-slate-500/30 hover:bg-slate-500/50",
                      ].join(" ")}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>

                {/* Prev / Next */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    className="w-10 h-10 rounded-full border border-navy-700/40 flex items-center justify-center text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-colors duration-200 cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <HiOutlineChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    className="w-10 h-10 rounded-full border border-navy-700/40 flex items-center justify-center text-slate-400 hover:text-accent-cyan hover:border-accent-cyan/30 transition-colors duration-200 cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <HiOutlineChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
