import { categoriesOf } from "@/data/projectCategories";
import type { Project } from "@/types/content";
import { ProjectImage } from "./ProjectImage";
import { StatusBadge } from "./StatusBadge";

interface DirectoryCardProps {
  project: Project;
  onOpen: () => void;
}

export function DirectoryCard({ project, onOpen }: DirectoryCardProps) {
  const category = categoriesOf(project)[0]?.label;
  const status = project.status ?? "completed";

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/50 text-left transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-accent focus-visible:-translate-y-1"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden bg-surface-2">
        <ProjectImage src={project.image} title={project.title} variant="card" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-label text-accent-text">{category}</span>
          {status !== "completed" ? <StatusBadge status={status} /> : null}
        </div>
        <span className="block font-display text-xl tracking-tight">{project.title}</span>
        <span className="line-clamp-3 text-sm text-muted">{project.overview}</span>
      </div>
    </button>
  );
}