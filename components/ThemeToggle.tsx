"use client";

import { useCallback, useEffect, useState } from "react";

function syncThemeColor(theme: "dark" | "light") {
  const color = theme === "light" ? "#F4F8F4" : "#070D0A";
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
    m.setAttribute("content", color);
    m.removeAttribute("media");
  });
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    setTheme(current);
    try {
      if (localStorage.getItem("theme")) syncThemeColor(current);
    } catch {
      /* private mode — meta stays on OS preference */
    }
  }, []);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme-transition", "");
    window.setTimeout(() => root.removeAttribute("data-theme-transition"), 350);
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode — theme just won't persist */
    }
    syncThemeColor(next);
    setTheme(next);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted transition-colors hover:border-signal hover:text-signal"
    >
      {theme === null ? "◐" : theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
