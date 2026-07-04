"use client";

import { useEffect, useState } from "react";

export default function TypeLine({
  text,
  prefix = "$ ",
  speed = 35,
  startDelay = 400,
  className = "",
}: {
  text: string;
  prefix?: string;
  speed?: number;
  startDelay?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      setStarted(true);
      return;
    }
    const t = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(t);
  }, [startDelay, text.length]);

  useEffect(() => {
    if (!started || count >= text.length) return;
    const t = window.setTimeout(() => setCount((c) => c + 1), speed);
    return () => window.clearTimeout(t);
  }, [started, count, speed, text.length]);

  return (
    <span className={`font-mono ${className}`}>
      <span aria-hidden className="select-none text-faint">
        {prefix}
      </span>
      <span aria-hidden className="text-signal">
        {text.slice(0, count)}
      </span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] bg-signal animate-blink"
      />
      <span className="sr-only">
        {prefix}
        {text}
      </span>
    </span>
  );
}
