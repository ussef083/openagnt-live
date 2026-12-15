export type ProjectSectionView = "list" | "tiles";

export const projectSectionIds = [
  "overview",
  "planning",
  "funding",
  "photovoltaic",
] as const;

export type ProjectSectionId = (typeof projectSectionIds)[number];

export function defaultViewForSection(_section: ProjectSectionId): ProjectSectionView {
  return "list";
}
