"use client";

/* ============================================================
   Hero — Full-viewport hero with animated gradient mesh,
   staggered text entrance, and floating geometric elements.
   ============================================================ */

import { motion } from "framer-motion";
import { HiOutlineArrowRight, HiOutlinePlay } from "react-icons/hi2";
import Button from "@/components/ui/Button";

/* Stagger container for child animations */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ── Animated gradient mesh background ──────────────── */}
      <div className="absolute inset-0 hero-mesh" />

      {/* ── Subtle grid pattern overlay ────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0 / 0.1) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Floating geometric accents ─────────────────────── */}
      <div className="absolute top-1/4 right-[15%] w-72 h-72 rounded-full bg-accent-cyan/5 blur-3xl" style={{ animation: "float-slow 8s ease-in-out infinite" }} />
      <div className="absolute bottom-1/3 left-[10%] w-56 h-56 rounded-full bg-accent-blue/5 blur-3xl" style={{ animation: "float 6s ease-in-out infinite 1s" }} />

      {/* ── Content ────────────────────────────────────────── */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left — Text content */}
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide border border-accent-cyan/20 text-accent-cyan bg-accent-cyan/5 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                Enterprise Training Platform
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-100 leading-[1.1]"
            >
              Next-Gen{" "}
              <span className="gradient-text">Expertise</span>
              <br />
              for Your Enterprise
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg lg:text-xl text-slate-400 max-w-xl leading-relaxed"
            >
              Cultivate high-performance teams through strategic, tailored
              upskilling — powered by industry insights, world-class faculty,
              and measurable impact frameworks.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                icon={<HiOutlineArrowRight className="w-5 h-5" />}
                onClick={() => scrollTo("contact")}
              >
                Schedule Consultation
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={<HiOutlinePlay className="w-5 h-5" />}
                onClick={() => scrollTo("edge")}
              >
                Explore Programs
              </Button>
            </motion.div>

            {/* Trust signal */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {[
                  "bg-accent-cyan",
                  "bg-accent-blue",
                  "bg-accent-emerald",
                  "bg-accent-amber",
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full ${bg} border-2 border-navy-950 flex items-center justify-center text-navy-950 text-xs font-bold`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                Trusted by{" "}
                <span className="text-slate-200 font-medium">50+ enterprises</span>{" "}
                across India
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Abstract geometric element */}
          <motion.div
            className="hidden lg:flex lg:col-span-5 justify-center items-center"
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative w-80 h-80 xl:w-96 xl:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-navy-700/40" style={{ animation: "float-slow 10s ease-in-out infinite" }} />

              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border border-accent-cyan/15" style={{ animation: "float 7s ease-in-out infinite 0.5s" }} />

              {/* Inner solid */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-accent-cyan/10 to-accent-blue/10 backdrop-blur-sm flex items-center justify-center" style={{ animation: "float-slow 8s ease-in-out infinite 1s" }}>
                <div className="text-center">
                  <div className="text-5xl font-bold gradient-text">10K+</div>
                  <div className="text-sm text-slate-400 mt-1">
                    Professionals Trained
                  </div>
                </div>
              </div>

              {/* Orbiting dots */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const x = 50 + 46 * Math.cos(rad);
                const y = 50 + 46 * Math.sin(rad);
                return (
                  <div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-accent-cyan/40"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      animation: `float ${4 + i * 0.5}s ease-in-out infinite ${i * 0.3}s`,
                    }}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-slate-500/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-accent-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
}
