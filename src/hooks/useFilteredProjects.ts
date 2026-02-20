import { useMemo } from "react";
import type { Project, Status, SortOrder } from "../types";

interface FilterState {
  search: string;
  statusFilter: Status | "";
  sortOrder: SortOrder;
}

export function useFilteredProjects(
  projects: Project[],
  filterState: FilterState
): Project[] {
  return useMemo(() => {
    let result = [...projects];

    if (filterState.search.trim()) {
      const q = filterState.search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.owner.toLowerCase().includes(q)
      );
    }

    if (filterState.statusFilter) {
      result = result.filter((p) => p.status === filterState.statusFilter);
    }

    result.sort((a, b) => {
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return filterState.sortOrder === "asc" ? aTime - bTime : bTime - aTime;
    });

    return result;
  }, [projects, filterState.search, filterState.statusFilter, filterState.sortOrder]);
}
