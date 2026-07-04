"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, useSpring } from "framer-motion";
import type { Stat } from "@/content/data";

export default function StatTile({ label, value, suffix = "" }: Stat) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const spring = useSpring(0, { stiffness: 80, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => spring.on("change", (v) => setDisplay(Math.round(v))), [spring]);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    spring.set(value);
  }, [inView, reduce, value, spring]);

  return (
    <div ref={ref} className="rounded-lg border border-line bg-panel p-5">
      <div className="font-sans text-3xl font-extrabold text-text sm:text-4xl">
        {display}
        {suffix}
      </div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-faint">
        {label}
      </div>
    </div>
  );
}
