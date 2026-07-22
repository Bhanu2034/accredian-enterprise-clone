"use client";

/* ============================================================
   ScrollReveal — Reusable scroll-triggered animation wrapper
   Wraps children with fade + slide entrance on viewport entry.
   ============================================================ */

import { useRef } from "react";
import { motion, useInView, type UseInViewOptions } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  /** Animation direction: which direction the element slides FROM */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Delay in seconds before animation starts */
  delay?: number;
  /** Duration of the animation in seconds */
  duration?: number;
  /** Distance in pixels the element travels */
  distance?: number;
  /** Additional CSS class names */
  className?: string;
  /** Whether to animate only once or every time it enters view */
  once?: boolean;
  /** IntersectionObserver margin — negative values trigger earlier */
  viewMargin?: UseInViewOptions["margin"];
}

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  distance = 40,
  className = "",
  once = true,
  viewMargin = "-80px" as UseInViewOptions["margin"],
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: viewMargin });

  /* Compute initial offset based on direction */
  const offsetMap = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  const offset = offsetMap[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, x: offset.x, y: offset.y }
      }
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  );
}
