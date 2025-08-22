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
    localStorage.setItem("theme", willBeDark ? "dark" : "light");
    setIsDark(willBeDark);
  }

  const base =
    "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition focus:outline-none focus:ring-2";
  const styles =
    variant === "hero"
      ? "border border-white/30 bg-white/10 text-white hover:bg-white/20 focus:ring-white/40"
      : "border border-neutral-200 bg-white hover:bg-neutral-100 focus:ring-primary-300/40 " +
        "dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800";

  return (
    <button
      onClick={toggle}
      aria-label="Cambiar tema"
      title={isDark ? "Cambiar a claro" : "Cambiar a oscuro"}
      className={`${base} ${styles}`}
    >
      {isDark ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zM1 13h3v-2H1v2zm10 10h2v-3h-2v3zm9-10v-2h3v2h-3zm-2.95 7.95l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM13 1h-2v3h2V1zm4.24 3.05l1.42 1.42 1.79-1.8-1.41-1.41-1.8 1.79zM12 6a6 6 0 100 12A6 6 0 0012 6z" />
        </svg>
      )}
      <span className="hidden sm:inline">{isDark ? "Oscuro" : "Claro"}</span>
    </button>
  );
}
