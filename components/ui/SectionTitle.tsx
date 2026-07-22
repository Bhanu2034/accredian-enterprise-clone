"use client";

/* ============================================================
   SectionTitle — Animated heading with gradient accent word
   Appears with scroll-reveal and an animated underline.
   ============================================================ */

import ScrollReveal from "./ScrollReveal";

interface SectionTitleProps {
  /** The full heading. The `highlight` word gets gradient styling. */
  title: string;
  /** The word(s) in the title to render with gradient text */
  highlight: string;
  /** Optional subtitle beneath the heading */
  subtitle?: string;
  /** Alignment */
  align?: "left" | "center";
  /** Additional class names */
  className?: string;
}

export default function SectionTitle({
  title,
  highlight,
  subtitle,
  align = "center",
  className = "",
}: SectionTitleProps) {
  /* Split the title around the highlighted word(s) */
  const parts = title.split(highlight);

  return (
    <ScrollReveal
      direction="up"
      className={[
        align === "center" ? "text-center" : "text-left",
        "mb-16",
        className,
      ].join(" ")}
    >
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-100 leading-tight">
        {parts[0]}
        <span className="gradient-text">{highlight}</span>
        {parts[1] ?? ""}
      </h2>

      {subtitle && (
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* Animated underline accent */}
      <div
        className={[
          "mt-6 h-1 w-16 rounded-full",
          "bg-gradient-to-r from-accent-cyan to-accent-blue",
          align === "center" ? "mx-auto" : "",
        ].join(" ")}
      />
    </ScrollReveal>
  );
}
