"use client";

import { Box, Cpu, Layers, LayoutGrid, Palette, Smartphone, type LucideIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import type { CategoryIcon, ProjectCategory } from "@/data/projectCategories";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";
import { StatusBadge, statusLabel } from "./StatusBadge";

const ICONS: Record<CategoryIcon, LucideIcon> = {
  layers: Layers,
  cpu: Cpu,
  palette: Palette,
  smartphone: Smartphone,
  box: Box,
  grid: LayoutGrid,
};

/** A thin line with a soft highlight that drifts across it. Not a loading indicator. */
function PlaceholderLine({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  const runnerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const runner = runnerRef.current;
    if (!runner || reducedMotion) return;

    const animation = runner.animate(
      [{ transform: "translateX(-100%)" }, { transform: "translateX(400%)" }],
      { duration: 3800, iterations: Infinity, easing: "ease-in-out" },
    );
    return () => animation.cancel();
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className={cn("relative h-px w-full overflow-hidden bg-line", className)}>
      <span
        ref={runnerRef}
        className={cn(
          "absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-accent to-transparent",
          reducedMotion && "hidden",
        )}
      />
    </div>
  );
}

interface CategoryPlaceholderProps {
  category: ProjectCategory;
  /** A smaller version, used for the "On the horizon" row. */
  compact?: boolean;
}

export function CategoryPlaceholder({ category, compact = false }: CategoryPlaceholderProps) {
  const { placeholder } = category;
  const Icon = ICONS[placeholder.icon];
  const status = statusLabel(placeholder.status);

  if (compact) {
    return (
      <section
        aria-label={`${category.label}: ${status}`}
        className="h-full rounded-2xl border border-dashed border-line p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line text-accent-text">
            <Icon size={18} aria-hidden="true" />
          </span>
          <StatusBadge status={placeholder.status} />
        </div>
        <p className="mt-4 font-mono text-label text-muted">{category.label}</p>
        <p className="mt-1 font-display text-lg tracking-tight">{placeholder.heading}</p>
        <PlaceholderLine className="mt-5" />
      </section>
    );
  }

  return (
    <section
      aria-label={`${category.label}: ${status}`}
      className="glass relative overflow-hidden rounded-3xl border-dashed p-8 sm:p-12"
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong text-accent-text">
          <Icon size={22} aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="font-mono text-label text-muted">{category.label}</p>
          <StatusBadge status={placeholder.status} />
        </div>
      </div>

      <h3 className="mt-8 font-display text-3xl tracking-tight sm:text-4xl">{placeholder.heading}</h3>
      <p className="mt-3 max-w-xl text-lg text-muted">{placeholder.description}</p>
      {placeholder.supporting ? (
        <p className="mt-6 font-mono text-label text-accent-text">{placeholder.supporting}</p>
      ) : null}

      <PlaceholderLine className="mt-10" />
    </section>
  );
}