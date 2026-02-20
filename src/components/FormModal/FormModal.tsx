import { useState, useEffect } from "react";
import type { Project, Status, ProjectFormData, FormErrors } from "../../types";
import { validateProjectForm } from "../../utils/validation";
import "./FormModal.css";

const STATUS_OPTIONS: Status[] = ["Planned", "In Progress", "Done"];

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProjectFormData) => void;
  project?: Project | null;
}

const emptyForm: ProjectFormData = {
  name: "",
  owner: "",
  status: "Planned",
  budget: "",
};

export function FormModal({
  isOpen,
  onClose,
  onSubmit,
  project,
}: FormModalProps) {
  const [form, setForm] = useState<ProjectFormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      if (project) {
        setForm({
          name: project.name,
          owner: project.owner,
          status: project.status,
          budget: project.budget !== undefined ? String(project.budget) : "",
        });
      } else {
        setForm(emptyForm);
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, project]);

  const handleChange = (field: keyof ProjectFormData, value: string | Status) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const nextErrors = validateProjectForm({ ...form, [field]: value });
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field as keyof typeof nextErrors] }));
    }
  };

  const handleBlur = (field: keyof ProjectFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateProjectForm(form);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field as keyof typeof nextErrors] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, owner: true, budget: true });
    const nextErrors = validateProjectForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(form);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{project ? "Edit Project" : "Create Project"}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              className={errors.name ? "input-error" : ""}
              placeholder="Project name"
              autoFocus
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="owner">Owner *</label>
            <input
              id="owner"
              type="text"
              value={form.owner}
              onChange={(e) => handleChange("owner", e.target.value)}
              onBlur={() => handleBlur("owner")}
              className={errors.owner ? "input-error" : ""}
              placeholder="Owner name"
            />
            {errors.owner && <span className="error-text">{errors.owner}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value as Status)}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Budget</label>
            <input
              id="budget"
              type="number"
              min="0"
              step="0.01"
              value={form.budget}
              onChange={(e) => handleChange("budget", e.target.value)}
              onBlur={() => handleBlur("budget")}
              className={errors.budget ? "input-error" : ""}
              placeholder="0"
            />
            {errors.budget && <span className="error-text">{errors.budget}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {project ? "Save" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
