import type { ProjectSectionView } from "./project-section-view";

export function nextView(view: ProjectSectionView): ProjectSectionView {
  return view === "list" ? "tiles" : "list";
}

export function viewLabel(view: ProjectSectionView) {
  return view === "list" ? "List" : "Tiles";
}
