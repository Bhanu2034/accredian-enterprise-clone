"use client";

/* ============================================================
   FAQ — Accordion with smooth expand/collapse animations
   Uses framer-motion AnimatePresence for height animation.
   ============================================================ */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { faqItems } from "@/data/content";
import { HiOutlineChevronDown } from "react-icons/hi2";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Frequently Asked Questions"
          highlight="Questions"
          subtitle="Everything you need to know about our enterprise training programs."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqItems.map((item, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.06}>
              <div className="glass-card rounded-xl overflow-hidden">
                {/* Question button */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer group"
                  aria-expanded={openIndex === i}
                >
                  <span className="text-sm font-medium text-slate-100 pr-4 group-hover:text-accent-cyan transition-colors duration-200">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 text-slate-400"
                  >
                    <HiOutlineChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
                        opacity: { duration: 0.2, delay: 0.05 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-navy-700/30 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
