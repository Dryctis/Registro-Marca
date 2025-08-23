"use client";

import { useEffect, useState } from "react";

type Variant = "default" | "hero";

export function ThemeToggle({ variant = "default" }: { variant?: Variant }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const html = document.documentElement;
    const willBeDark = !html.classList.contains("dark");
    html.classList.toggle("dark", willBeDark);
    html.style.colorScheme = willBeDark ? "dark" : "light";
    try { localStorage.setItem("theme", willBeDark ? "dark" : "light"); } catch {}
    setIsDark(willBeDark);
  }

  const base =
    "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm outline-none transition " +
    "focus-visible:ring-2 focus-visible:ring-[var(--color-ring)]";

  const styles =
    variant === "hero"
      ? "bg-white/15 hover:bg-white/25 text-white"
      : "border border-[var(--border-color)] bg-[var(--surface)] " +
        "hover:bg-[var(--muted-surface)] text-[var(--foreground)]";

  return (
    <button
      onClick={toggle}
      aria-label="Cambiar tema"
      title={isDark ? "Cambiar a claro" : "Cambiar a oscuro"}
      className={`${base} ${styles}`}
    >
      {isDark ? (
        // Luna
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        // Sol
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zM1 13h3v-2H1v2zm10 10h2v-3h-2v3zm9-10v-2h3v2h-3zm-2.95 7.95l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM13 1h-2v3h2V1zm4.24 3.05l1.42 1.42 1.79-1.8-1.41-1.41-1.8 1.79zM12 6a6 6 0 100 12A6 6 0 0012 6z" />
        </svg>
      )}
      <span className="hidden sm:inline">{isDark ? "Oscuro" : "Claro"}</span>
    </button>
  );
}
