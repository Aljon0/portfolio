import { useMemo, useSyncExternalStore } from "react";
import { ALL_CATEGORY_ID } from "@/data/projectCategories";

export type ProjectsView =
  | { type: "closed" }
  | { type: "directory"; category: string }
  | { type: "project"; id: string };

export type OpenView = Exclude<ProjectsView, { type: "closed" }>;

const ROUTE_EVENT = "portfolio:projects-route";

function parse(search: string): ProjectsView {
  const params = new URLSearchParams(search);
  const project = params.get("project");
  if (project) return { type: "project", id: project };
  if (params.get("view") === "projects") {
    return { type: "directory", category: params.get("category") ?? ALL_CATEGORY_ID };
  }
  return { type: "closed" };
}

function buildUrl(view: ProjectsView): string {
  const params = new URLSearchParams();
  if (view.type === "project") {
    params.set("project", view.id);
  } else if (view.type === "directory") {
    params.set("view", "projects");
    if (view.category !== ALL_CATEGORY_ID) params.set("category", view.category);
  }
  const query = params.toString();
  return `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
}

/** How many history entries the overlay has pushed (0 when it was opened from a link). */
function depthOf(): number {
  const state: unknown = window.history.state;
  if (typeof state === "object" && state !== null && "pw" in state && typeof state.pw === "number") {
    return state.pw;
  }
  return 0;
}

function notify(): void {
  window.dispatchEvent(new Event(ROUTE_EVENT));
}

function push(view: OpenView): void {
  window.history.pushState({ pw: depthOf() + 1 }, "", buildUrl(view));
  notify();
}

function replace(view: ProjectsView): void {
  const depth = depthOf();
  window.history.replaceState(depth > 0 ? { pw: depth } : {}, "", buildUrl(view));
  notify();
}

export const projectsActions = {
  openDirectory(category: string = ALL_CATEGORY_ID): void {
    push({ type: "directory", category });
  },

  openProject(id: string): void {
    push({ type: "project", id });
  },

  /** Changing the filter replaces the entry, so the back button isn't flooded. */
  setCategory(category: string): void {
    replace({ type: "directory", category });
  },

  /** From a project back to the directory. */
  back(): void {
    if (depthOf() > 1) window.history.back();
    else replace({ type: "directory", category: ALL_CATEGORY_ID });
  },

  close(): void {
    const depth = depthOf();
    if (depth > 0) {
      window.history.go(-depth);
      return;
    }
    // Opened from a link: there is no earlier entry of ours, so clean the URL instead.
    replace({ type: "closed" });
    document.getElementById("projects")?.scrollIntoView({ block: "start" });
  },
};

function subscribe(onChange: () => void): () => void {
  window.addEventListener("popstate", onChange);
  window.addEventListener(ROUTE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(ROUTE_EVENT, onChange);
  };
}

function getSnapshot(): string {
  return window.location.search;
}

function getServerSnapshot(): string {
  return "";
}

export function useProjectsView(): ProjectsView {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => parse(search), [search]);
}