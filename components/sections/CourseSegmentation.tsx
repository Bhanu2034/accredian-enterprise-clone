"use client";

/* ============================================================
   CourseSegmentation — Tabbed course catalog with
   asymmetric CSS Grid and mixed card sizes.
   ============================================================ */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { courseCategories } from "@/data/content";
import { HiOutlineClock, HiOutlineSignal } from "react-icons/hi2";

export default function CourseSegmentation() {
  const [activeTab, setActiveTab] = useState(courseCategories[0].id);
  const activeCategory = courseCategories.find((c) => c.id === activeTab)!;

  return (
    <section id="courses" className="relative py-24">
      {/* Background treatment */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900/20 to-navy-950 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Tailored Course Segmentation"
          highlight="Tailored"
          subtitle="Browse our enterprise programs by specialization, seniority level, or industry vertical."
        />

        {/* ── Tab Switcher ─────────────────────────────────── */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-navy-900/60 border border-navy-700/30">
            {courseCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={[
                  "relative px-5 py-2.5 text-sm font-medium rounded-lg",
                  "transition-colors duration-200 cursor-pointer",
                  activeTab === cat.id
                    ? "text-slate-100"
                    : "text-slate-400 hover:text-slate-200",
                ].join(" ")}
              >
                {activeTab === cat.id && (
                  <motion.div
                    layoutId="course-tab"
                    className="absolute inset-0 bg-navy-700/50 rounded-lg"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Asymmetric Course Grid ───────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Desktop: asymmetric grid — larger first card, mixed sizes */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-6">
              {activeCategory.courses.map((course, i) => {
                /* Asymmetric spans: first card 7 cols, second 5 cols,
                   then alternating 4-4-4, etc. */
                let colSpan = "lg:col-span-4";
                if (i === 0) colSpan = "lg:col-span-7";
                if (i === 1) colSpan = "lg:col-span-5";

                return (
                  <div key={course.title} className={colSpan}>
                    <CourseCard course={course} index={i} />
                  </div>
                );
              })}
            </div>

            {/* Mobile: stack */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeCategory.courses.map((course, i) => (
                <CourseCard key={course.title} course={course} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ── Course Card Sub-component ─────────────────────────────── */
import type { CourseItem } from "@/types";

function CourseCard({
  course,
  index,
}: {
  course: CourseItem;
  index: number;
}) {
  return (
    <ScrollReveal direction="up" delay={index * 0.08}>
      <div className="glass-card gradient-border rounded-2xl p-6 h-full group transition-all duration-400">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-100 mb-1 tracking-tight group-hover:text-accent-cyan transition-colors duration-200">
              {course.title}
            </h3>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <HiOutlineSignal className="w-3.5 h-3.5" />
                {course.level}
              </span>
              <span className="flex items-center gap-1">
                <HiOutlineClock className="w-3.5 h-3.5" />
                {course.duration}
              </span>
            </div>
          </div>

          {/* Level badge */}
          <span
            className={`px-2.5 py-1 text-xs font-medium rounded-md bg-${course.accentColor}/10 text-${course.accentColor} border border-${course.accentColor}/20`}
          >
            {course.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4">
          {course.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-navy-800/60 text-slate-300 border border-navy-700/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}
