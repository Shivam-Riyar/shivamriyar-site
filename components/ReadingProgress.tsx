"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-0 right-0 h-px origin-left bg-signal"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
