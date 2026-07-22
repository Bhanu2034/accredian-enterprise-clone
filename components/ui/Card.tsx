"use client";

/* ============================================================
   Card — Glassmorphism surface with hover micro-interactions
   Variants: glass (translucent), solid (opaque), outline (border).
   ============================================================ */

import { motion } from "framer-motion";

type CardVariant = "glass" | "solid" | "outline";

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  className?: string;
  /** Enable hover lift + glow effect */
  hoverable?: boolean;
  /** Optional click handler */
  onClick?: () => void;
  /** Gradient border on hover */
  gradientBorder?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  glass: "glass-card",
  solid: "bg-navy-900 border border-navy-700/50",
  outline: "border border-navy-700/40 bg-transparent",
};

export default function Card({
  children,
  variant = "glass",
  className = "",
  hoverable = true,
  onClick,
  gradientBorder = false,
}: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={
        hoverable
          ? { y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }
          : undefined
      }
      className={[
        "rounded-2xl p-6 overflow-hidden",
        "transition-shadow duration-400",
        hoverable && "hover:shadow-xl hover:shadow-accent-cyan/5",
        gradientBorder && "gradient-border",
        variantClasses[variant],
        onClick && "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </motion.div>
  );
}
