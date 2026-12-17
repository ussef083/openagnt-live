import type { ProjectSectionView } from "./project-section-view";

export function emptyViewMessage(view: ProjectSectionView, section: string): string {
  return view === "tiles"
    ? `No projects in ${section} yet. Switch to list view or create a project.`
    : `No projects in ${section} yet. Create a project to get started.`;
}
