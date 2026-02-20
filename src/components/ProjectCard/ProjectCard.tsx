import type { Project } from "../../types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatBudget(budget: number | undefined): string {
  if (budget === undefined) return "—";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(budget);
}

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <h3 className="project-card-title">{project.name}</h3>
        <span className={`status-badge status-${project.status.replace(" ", "-").toLowerCase()}`}>
          {project.status}
        </span>
      </div>

      <dl className="project-card-meta">
        <div>
          <dt>Owner</dt>
          <dd>{project.owner}</dd>
        </div>
        <div>
          <dt>Budget</dt>
          <dd>{formatBudget(project.budget)}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{formatDate(project.createdAt)}</dd>
        </div>
      </dl>

      <div className="project-card-actions">
        <button
          type="button"
          className="btn-edit"
          onClick={() => onEdit(project.id)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(project.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
