import type { Project, ProjectStatus } from "@/types/content";

/** Icons available for placeholders. Add more by extending this list and the map in CategoryPlaceholder.tsx. */
export type CategoryIcon = "layers" | "cpu" | "palette" | "smartphone" | "box" | "grid";

export interface CategoryPlaceholder {
  /** Never "completed": a placeholder means there is nothing published yet. */
  status: Exclude<ProjectStatus, "completed">;
  heading: string;
  description: string;
  supporting?: string;
  icon: CategoryIcon;
}

export interface ProjectCategory {
  id: string;
  label: string;
  /** Shown only while the category has no projects. Edit freely. */
  placeholder: CategoryPlaceholder;
}

export const ALL_CATEGORY_ID = "all";
export const ALL_CATEGORY_LABEL = "All Projects";

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  {
    id: "fullstack",
    label: "Full Stack & SaaS Applications",
    placeholder: {
      status: "in-the-works",
      heading: "More full stack builds are on the way.",
      description: "I'm always shipping new products from interface to database.",
      supporting: "More to come.",
      icon: "layers",
    },
  },
  {
    id: "ai",
    label: "AI & Intelligent Systems",
    placeholder: {
      status: "in-the-works",
      heading: "New intelligent systems are taking shape.",
      description: "I'm building more ways to put AI to work inside real products.",
      supporting: "More to come.",
      icon: "cpu",
    },
  },
  {
    id: "brand",
    label: "Brand & Web Experiences",
    placeholder: {
      status: "in-the-works",
      heading: "A different kind of canvas.",
      description: "I'm shaping brand-led web experiences where motion and storytelling lead.",
      supporting: "More to come.",
      icon: "palette",
    },
  },
  {
    id: "mobile",
    label: "Mobile Applications",
    placeholder: {
      status: "in-the-works",
      heading: "Something new is taking shape.",
      description: "I'm working toward bringing my ideas beyond the browser.",
      supporting: "More to come.",
      icon: "smartphone",
    },
  },
  {
    id: "interactive3d",
    label: "3D & Interactive Experiences",
    placeholder: {
      status: "exploring",
      heading: "Exploring what's possible in 3D.",
      description: "I'm experimenting with more immersive, interactive ways to tell a story.",
      supporting: "More to come.",
      icon: "box",
    },
  },
];

export function categoriesOf(project: Project): ProjectCategory[] {
  return project.categoryIds.flatMap((id) =>
    PROJECT_CATEGORIES.filter((category) => category.id === id),
  );
}