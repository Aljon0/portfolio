import type { ProjectStatus } from "@/types/content";

const LABELS: Record<ProjectStatus, string> = {
  "in-the-works": "In the works",
  "on-the-roadmap": "On the roadmap",
  exploring: "Exploring",
  completed: "Completed",
};

export function statusLabel(status: ProjectStatus): string {
  return LABELS[status];
}

function StatusDot({ status }: { status: ProjectStatus }) {
  switch (status) {
    case "in-the-works":
      return (
        <span aria-hidden="true" className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
      );
    case "on-the-roadmap":
      return <span aria-hidden="true" className="h-2 w-2 rounded-full border border-accent-text" />;
    case "exploring":
      return (
        <span
          aria-hidden="true"
          className="h-2 w-2 animate-pulse rounded-full bg-accent-soft motion-reduce:animate-none"
        />
      );
    case "completed":
      return <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />;
  }
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
      <StatusDot status={status} />
      {LABELS[status]}
    </span>
  );
}