import { readStoredView, storeView } from "./project-storage";

export type ProjectSectionView = "list" | "tiles";

export const projectSectionIds = [
  "overview",
  "planning",
  "funding",
  "photovoltaic",
] as const;

export type ProjectSectionId = (typeof projectSectionIds)[number];

export function defaultViewForSection(section: ProjectSectionId): ProjectSectionView {
  return readStoredView(section) ?? "list";
}

export function saveViewForSection(section: ProjectSectionId, view: ProjectSectionView) {
  storeView(section, view);
}

export function viewForSection(section: ProjectSectionId): ProjectSectionView {
  return defaultViewForSection(section);
}
