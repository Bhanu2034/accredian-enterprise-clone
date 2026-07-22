"use client";

/* ============================================================
   AnimatedCounter — Scroll-triggered number counter
   Animates from 0 to `value` when the element enters the viewport.
   ============================================================ */

import { useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";

interface AnimatedCounterProps {
  /** Target number to count to */
  value: number;
  /** Suffix after the number (e.g., "+", "%") */
  suffix?: string;
  /** Animation duration in seconds */
  duration?: number;
  /** Additional CSS class names */
  className?: string;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 2,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (latest) => {
    /* Format large numbers: 10000 → "10,000" */
    return Math.round(latest).toLocaleString("en-IN");
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionVal, value, {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
      return () => controls.stop();
    }
  }, [isInView, motionVal, value, duration]);

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
