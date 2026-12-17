import type { ProjectSectionId, ProjectSectionView } from "./project-section-view";

const STORAGE_KEY = "openagnt:projects:project-section-view";

export function storageKey(section: ProjectSectionId) {
  return `${STORAGE_KEY}:${section}`;
}

export function readStoredView(section: ProjectSectionId): ProjectSectionView | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(storageKey(section));
    return raw === "list" || raw === "tiles" ? raw : null;
  } catch {
    return null;
  }
}

export function storeView(section: ProjectSectionId, view: ProjectSectionView) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(storageKey(section), view);
  } catch {
    // storage can be unavailable in private mode
  }
}

export function clearStoredView(section: ProjectSectionId) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.removeItem(storageKey(section));
  } catch {
    // ignore blocked storage
  }
}
