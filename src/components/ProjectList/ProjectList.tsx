import { useState } from "react";
import type { Project } from "../../types";
import { ProjectCard } from "../ProjectCard";
import { ProjectTable } from "../ProjectTable";
import { EmptyState } from "../EmptyState";
import "./ProjectList.css";

type ViewMode = "cards" | "table";

interface ProjectListProps {
  projects: Project[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onCreateClick: () => void;
  hasActiveFilters: boolean;
}

export function ProjectList({
  projects,
  onEdit,
  onDelete,
  onCreateClick,
  hasActiveFilters,
}: ProjectListProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  if (projects.length === 0) {
    return (
      <EmptyState
        hasFilters={hasActiveFilters}
        onCreateClick={onCreateClick}
      />
    );
  }

  return (
    <div className="project-list">
      <div className="project-list-toolbar">
        <span className="project-count">
          {projects.length} project{projects.length !== 1 ? "s" : ""}
        </span>
        <div className="view-toggle">
          <button
            type="button"
            className={viewMode === "cards" ? "active" : ""}
            onClick={() => setViewMode("cards")}
            aria-pressed={viewMode === "cards"}
          >
            Cards
          </button>
          <button
            type="button"
            className={viewMode === "table" ? "active" : ""}
            onClick={() => setViewMode("table")}
            aria-pressed={viewMode === "table"}
          >
            Table
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <ProjectTable
          projects={projects}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    </div>
  );
}
