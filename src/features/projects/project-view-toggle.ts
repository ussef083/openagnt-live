import { readStoredView, storeView } from "./project-storage";
import type { ProjectSectionId, ProjectSectionView } from "./project-section-view";

export function nextView(view: ProjectSectionView): ProjectSectionView {
  return view === "list" ? "tiles" : "list";
}

export function viewLabel(view: ProjectSectionView) {
  return view === "list" ? "List view" : "Tile view";
}

export function toggleAriaLabel(view: ProjectSectionView) {
  return view === "list" ? "Switch to tile view" : "Switch to list view";
}

export function toggleTitle(view: ProjectSectionView) {
  return view === "list" ? "Show project cards as tiles" : "Show project cards as a list";
}

export function persistedView(section: ProjectSectionId, current: ProjectSectionView) {
  return readStoredView(section) ?? current;
}

export function persistView(section: ProjectSectionId, view: ProjectSectionView) {
  storeView(section, view);
}

export function resetSectionView(section: ProjectSectionId) {
  persistView(section, "list");
}
