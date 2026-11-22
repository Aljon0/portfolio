"use client";

import { useLayoutEffect, useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ALL_CATEGORY_ID, ALL_CATEGORY_LABEL, PROJECT_CATEGORIES } from "@/data/projectCategories";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/animations/gsap";
import { projectsActions } from "@/lib/projectsRoute";
import { cn } from "@/lib/utils/cn";
import { CategoryPlaceholder } from "./CategoryPlaceholder";
import { DirectoryCard } from "./DirectoryCard";

function countIn(id: string): number {
  return projects.filter((project) => project.categoryIds.includes(id)).length;
}

const FILTERS = [
  { id: ALL_CATEGORY_ID, label: ALL_CATEGORY_LABEL, count: projects.length },
  ...PROJECT_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    count: countIn(category.id),
  })),
];

interface ProjectDirectoryProps {
  category: string;
  /** Runs an action after the current content has animated out. */
  go: (action: () => void) => void;
}

export function ProjectDirectory({ category, go }: ProjectDirectoryProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const firstResults = useRef(true);

  const activeId = FILTERS.some((filter) => filter.id === category) ? category : ALL_CATEGORY_ID;
  const active = FILTERS.find((filter) => filter.id === activeId);
  const activeCategory = PROJECT_CATEGORIES.find((item) => item.id === activeId);
  const visible =
    activeId === ALL_CATEGORY_ID
      ? projects
      : projects.filter((project) => project.categoryIds.includes(activeId));
  const emptyCategories = PROJECT_CATEGORIES.filter((item) => countIn(item.id) === 0);

  // Heading, intro and filters come in first.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (reducedMotion || !root) return;

    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          "[data-dir-intro]",
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
        )
        .fromTo(
          "[data-dir-filter]",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.05 },
          "-=0.25",
        );
    }, root);

    return () => context.revert();
  }, [reducedMotion]);

  // The results (cards or placeholders) follow, and again whenever the filter changes.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (reducedMotion || !root) return;

    const delay = firstResults.current ? 0.45 : 0;
    firstResults.current = false;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-dir-result]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, root);

    return () => context.revert();
  }, [activeId, reducedMotion]);

  return (
    <div ref={rootRef}>
      <div data-dir-intro>
        <SectionLabel>PROJECT ARCHIVE</SectionLabel>
      </div>
      <h2 data-dir-intro className="mt-5 font-display text-headline">
        Explore my work.
      </h2>
      <p data-dir-intro className="mt-4 max-w-2xl text-lg text-muted">
        The products, systems and experiments I&apos;ve built. Browse by category, then open a
        project for the full story.
      </p>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const pressed = filter.id === activeId;
          return (
            <div key={filter.id} data-dir-filter>
              <button
                type="button"
                aria-pressed={pressed}
                onClick={() => projectsActions.setCategory(filter.id)}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm transition-colors",
                  pressed
                    ? "border-accent bg-surface-2 text-fg"
                    : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {filter.label}
                {filter.count > 0 ? (
                  <span className="ml-2 font-mono text-xs text-muted">{filter.count}</span>
                ) : filter.id !== ALL_CATEGORY_ID ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="ml-2 inline-block h-1.5 w-1.5 rounded-full border border-accent-text align-middle"
                    />
                    <span className="sr-only"> (no projects yet)</span>
                  </>
                ) : null}
              </button>
            </div>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in{" "}
        {active?.label ?? ALL_CATEGORY_LABEL}.
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.id} data-dir-result>
              <DirectoryCard
                project={project}
                onOpen={() => go(() => projectsActions.openProject(project.id))}
              />
            </li>
          ))}
        </ul>
      ) : activeCategory ? (
        <div data-dir-result className="mt-8">
          <CategoryPlaceholder category={activeCategory} />
        </div>
      ) : null}

      {activeId === ALL_CATEGORY_ID && emptyCategories.length > 0 ? (
        <div className="mt-14">
          <h3 data-dir-result className="font-mono text-label text-muted">
            On the horizon
          </h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {emptyCategories.map((item) => (
              <li key={item.id} data-dir-result>
                <CategoryPlaceholder category={item} compact />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}