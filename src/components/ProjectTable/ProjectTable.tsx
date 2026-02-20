import type { Project } from "../../types";
import "./ProjectTable.css";

interface ProjectTableProps {
  projects: Project[];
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

export function ProjectTable({ projects, onEdit, onDelete }: ProjectTableProps) {
  return (
    <div className="table-wrapper">
      <table className="project-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Budget</th>
            <th>Created</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td className="cell-name">{project.name}</td>
              <td>{project.owner}</td>
              <td>
                <span
                  className={`status-badge status-${project.status.replace(" ", "-").toLowerCase()}`}
                >
                  {project.status}
                </span>
              </td>
              <td>{formatBudget(project.budget)}</td>
              <td>{formatDate(project.createdAt)}</td>
              <td className="cell-actions">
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
