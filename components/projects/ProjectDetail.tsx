"use client";

import Image from "next/image";
import { useId } from "react";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { categoriesOf } from "@/data/projectCategories";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useTypewriter } from "@/hooks/useTypewriter";
import { cn } from "@/lib/utils/cn";
import type { Project } from "@/types/content";
import { ProjectImage } from "./ProjectImage";
import { StatusBadge } from "./StatusBadge";

interface TextBlock {
  key: string;
  label: string;
  text: string;
}

/** Only sections that have real information are included. */
function buildBlocks(project: Project): TextBlock[] {
  const blocks: TextBlock[] = [];
  const add = (key: string, label: string, text: string | undefined) => {
    if (text && text.trim().length > 0) blocks.push({ key, label, text });
  };

  add("overview", "Overview", project.overview);

  const objective =
    project.objective ??
    [
      project.problem ? `Problem: ${project.problem}` : "",
      project.solution ? `Solution: ${project.solution}` : "",
    ]
      .filter((line) => line.length > 0)
      .join("\n");
  add("objective", "Objective", objective);

  add("contribution", "My contribution", project.contribution);

  if (project.features.length > 0) {
    add("features", "Features and interactions", project.features.map((item) => `– ${item}`).join("\n"));
  }

  add(
    "technical",
    "Technical implementation",
    [project.architecture, project.implementation].filter(Boolean).join("\n\n"),
  );
  add("challenges", "Challenges and solutions", project.challenges);

  return blocks;
}

export function ProjectDetail({ project }: { project: Project }) {
  const titleId = useId();
  const reducedMotion = useReducedMotion();

  const blocks = buildBlocks(project);
  const lengths = blocks.map((block) => block.text.length);
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((sum, length) => sum + length, 0));
  const { typed, done, skip } = useTypewriter(total, reducedMotion, 450);

  const categories = categoriesOf(project);
  const status = project.status ?? "completed";
  const showcase = project.showcase ?? [];

  return (
    <article aria-labelledby={titleId}>
      <div className="flex justify-center">
        <ProjectImage src={project.image} title={project.title} variant="full" />
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {categories.map((category) => (
            <span key={category.id} className="font-mono text-label text-accent-text">
              {category.label}
            </span>
          ))}
          {status !== "completed" ? <StatusBadge status={status} /> : null}
        </div>

        <h2 id={titleId} className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
          {project.title}
        </h2>

        {project.liveUrl || project.videoUrl || project.repoUrl ? (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {project.liveUrl ? (
              <TextLink href={project.liveUrl} external>
                Live demo
              </TextLink>
            ) : null}
            {project.videoUrl ? (
              <TextLink href={project.videoUrl} external>
                Video walkthrough
              </TextLink>
            ) : null}
            {project.repoUrl ? (
              <TextLink href={project.repoUrl} external>
                GitHub
              </TextLink>
            ) : null}
          </div>
        ) : null}

        {done ? null : (
          <button
            type="button"
            onClick={skip}
            className="mt-4 font-mono text-label text-muted transition-colors hover:text-accent-text"
          >
            Skip animation
          </button>
        )}

        {blocks.map((block, i) => {
          const start = starts[i] ?? 0;
          const length = block.text.length;
          const shown = Math.max(0, Math.min(length, typed - start));
          const started = typed > start;
          const typing = !done && typed >= start && typed < start + length;

          return (
            <div key={block.key} className="mt-6">
              <h3
                className={cn(
                  "font-mono text-label text-muted transition-opacity duration-300",
                  started ? "opacity-100" : "opacity-0",
                )}
              >
                {block.label}
              </h3>
              {/* Full text for screen readers, a hidden copy that reserves the space,
                  and the visible typed text on top. */}
              <div className="relative mt-2 text-muted">
                <p className="sr-only whitespace-pre-line">{block.text}</p>
                <p aria-hidden="true" className="invisible whitespace-pre-line">
                  {block.text}
                </p>
                <p aria-hidden="true" className="absolute inset-0 whitespace-pre-line text-fg/90">
                  {block.text.slice(0, shown)}
                  {typing ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-[1em] w-0.5 animate-pulse bg-accent-text align-[-0.12em] motion-reduce:animate-none"
                    />
                  ) : null}
                </p>
              </div>
            </div>
          );
        })}

        <div className={cn("transition-opacity duration-500", done ? "opacity-100" : "opacity-0")}>
          {project.stack.length > 0 ? (
            <div className="mt-8">
              <h3 className="font-mono text-label text-muted">Built with</h3>
              <ul aria-label="Technology stack" className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {showcase.length > 0 ? (
            <div className="mt-10">
              <h3 className="font-mono text-label text-muted">Visual showcase</h3>
              <ul className="mt-3 grid gap-4 sm:grid-cols-2">
                {showcase.map((src, index) => (
                  <li key={src}>
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${index + 1}`}
                      width={1600}
                      height={1000}
                      sizes="(min-width: 768px) 368px, 92vw"
                      className="h-auto w-full rounded-xl border border-line"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}