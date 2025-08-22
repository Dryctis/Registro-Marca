"use client";
import * as React from "react";

type Props = React.HTMLAttributes<HTMLDivElement>;

export default function GlassPanel({ className = "", ...rest }: Props) {
  return (
    <div
      className={[
        "rounded-xl border border-white/20 dark:border-white/10",
        "ring-1 ring-black/5 dark:ring-white/5",
        "bg-white/50 dark:bg-slate-900/40 backdrop-blur-md",
        "supports-[backdrop-filter]:bg-white/40 shadow-[var(--shadow-card)]",
        className,
      ].join(" ")}
      {...rest}
    />
  );
}
