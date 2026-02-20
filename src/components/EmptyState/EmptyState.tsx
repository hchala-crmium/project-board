import "./EmptyState.css";

interface EmptyStateProps {
  hasFilters?: boolean;
  onCreateClick?: () => void;
}

export function EmptyState({ hasFilters = false, onCreateClick }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden>
        📋
      </div>
      <h3 className="empty-state-title">
        {hasFilters ? "No projects match your filters" : "No projects yet"}
      </h3>
      <p className="empty-state-text">
        {hasFilters
          ? "Try adjusting your search or status filter."
          : "Create your first project to get started."}
      </p>
      {onCreateClick && (
        <button
          type="button"
          className="btn-create"
          onClick={onCreateClick}
        >
          Create Project
        </button>
      )}
    </div>
  );
}
