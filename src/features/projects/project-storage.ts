import type { ProjectSectionId, ProjectSectionView } from "./project-section-view";

const STORAGE_KEY = "openagnt:projects:project-section-view";

export function readStoredView(section: ProjectSectionId): ProjectSectionView | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY}:${section}`);
    return raw === "list" || raw === "tiles" ? raw : null;
  } catch {
    return null;
  }
}

export function storeView(section: ProjectSectionId, view: ProjectSectionView) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(`${STORAGE_KEY}:${section}`, view);
  } catch {
    // storage can be unavailable in private mode
  }
}
