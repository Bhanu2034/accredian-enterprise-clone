"use client";

/* ============================================================
   Button — Polymorphic CTA with micro-interactions
   Variants: primary (gradient + shimmer), secondary (outline),
   ghost (text-only).
   ============================================================ */

import { motion } from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  /** Optional icon rendered before text */
  icon?: React.ReactNode;
}

/* Size → Tailwind class mappings */
const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

/* Variant → Tailwind class mappings */
const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-gradient-to-r from-accent-cyan to-accent-blue",
    "text-navy-950 font-semibold",
    "shadow-lg shadow-accent-cyan/20",
    "shimmer-btn",
  ].join(" "),
  secondary: [
    "border border-accent-cyan/30 text-accent-cyan",
    "hover:bg-accent-cyan/10",
    "hover:border-accent-cyan/60",
  ].join(" "),
  ghost: [
    "text-slate-300 hover:text-accent-cyan",
    "hover:bg-white/5",
  ].join(" "),
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  disabled = false,
  icon,
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.03, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={[
        "relative inline-flex items-center justify-center gap-2",
        "rounded-lg font-medium tracking-wide",
        "transition-colors duration-300",
        "cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        sizeClasses[size],
        variantClasses[variant],
        className,
      ].join(" ")}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
