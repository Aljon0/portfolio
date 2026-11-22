"use client";

import { ArrowLeft } from "lucide-react";
import { useCallback, useLayoutEffect, useRef } from "react";
import { OverlayShell } from "@/components/overlay/OverlayShell";
import { ALL_CATEGORY_ID } from "@/data/projectCategories";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap } from "@/lib/animations/gsap";
import { projectsActions, type OpenView } from "@/lib/projectsRoute";
import { ProjectDetail } from "./ProjectDetail";
import { ProjectDirectory } from "./ProjectDirectory";

export function ProjectsOverlay({ view }: { view: OpenView }) {
  const reducedMotion = useReducedMotion();
  const contentRef = useRef<HTMLDivElement>(null);

  // An unknown project id in the URL falls back to the directory.
  const project = view.type === "project" ? projects.find((item) => item.id === view.id) : undefined;
  const category = view.type === "directory" ? view.category : ALL_CATEGORY_ID;
  const viewKey = project ? `project:${project.id}` : "directory";

  // Current content fades out, then the view changes.
  const go = useCallback(
    (action: () => void) => {
      const content = contentRef.current;
      if (reducedMotion || !content) {
        action();
        return;
      }
      gsap.to(content, { opacity: 0, y: -12, duration: 0.2, ease: "power2.in", onComplete: action });
    },
    [reducedMotion],
  );

  // The new view fades in.
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (reducedMotion || !content) return;

    const tween = gsap.fromTo(
      content,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", clearProps: "transform" },
    );
    return () => {
      tween.kill();
    };
  }, [viewKey, reducedMotion]);

  return (
    <OverlayShell
      label="Project archive"
      onClose={projectsActions.close}
      scrollKey={viewKey}
      topLeft={
        project ? (
          <button
            type="button"
            onClick={() => go(projectsActions.back)}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-canvas/60 px-4 text-sm text-muted backdrop-blur-sm transition-colors hover:border-accent hover:text-fg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All projects
          </button>
        ) : null
      }
    >
      <div ref={contentRef}>
        {project ? (
          <ProjectDetail key={project.id} project={project} />
        ) : (
          <ProjectDirectory category={category} go={go} />
        )}
      </div>
    </OverlayShell>
  );
}