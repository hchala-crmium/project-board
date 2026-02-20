import type { Status, SortOrder } from "../../types";
import "./Filters.css";

const STATUS_OPTIONS: { value: Status | ""; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "Planned", label: "Planned" },
  { value: "In Progress", label: "In Progress" },
  { value: "Done", label: "Done" },
];

interface FilterState {
  search: string;
  statusFilter: Status | "";
  sortOrder: SortOrder;
}

interface FiltersProps {
  filterState: FilterState;
  onSearchChange: (value: string) => void;
  onStatusFilterChange: (value: Status | "") => void;
  onSortOrderChange: (value: SortOrder) => void;
}

export function Filters({
  filterState,
  onSearchChange,
  onStatusFilterChange,
  onSortOrderChange,
}: FiltersProps) {
  return (
    <div className="filters">
      <div className="filter-search">
        <input
          type="search"
          placeholder="Search by name or owner..."
          value={filterState.search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
          aria-label="Search projects"
        />
      </div>

      <div className="filter-row">
        <div className="filter-group">
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={filterState.statusFilter}
            onChange={(e) =>
              onStatusFilterChange((e.target.value || "") as Status | "")
            }
            className="filter-select"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value || "all"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-order">Sort by date</label>
          <select
            id="sort-order"
            value={filterState.sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
            className="filter-select"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </div>
      </div>
    </div>
  );
}
