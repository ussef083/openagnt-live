import type { ProjectSectionId, ProjectSectionView } from "./project-section-view";

export const defaultSectionView = (section: ProjectSectionId): ProjectSectionView =>
  section === "photovoltaic" ? "tiles" : "list";

export function preferredView(
  section: ProjectSectionId,
  stored?: ProjectSectionView | null,
): ProjectSectionView {
  return stored ?? defaultSectionView(section);
}
