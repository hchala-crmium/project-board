import { useState, useCallback } from "react";
import type { Status, ProjectFormData, SortOrder } from "./types";
import { useProjects } from "./hooks/useProjects";
import { useFilteredProjects } from "./hooks/useFilteredProjects";
import { Filters } from "./components/Filters/Filters";
import { ProjectList } from "./components/ProjectList/ProjectList";
import { FormModal } from "./components/FormModal/FormModal";
import { DeleteConfirmModal } from "./components/DeleteConfirmModal/DeleteConfirmModal";
import "./App.css";

function parseBudget(value: string): number | undefined {
  const trimmed = value.trim();
  if (trimmed === "") return undefined;
  const num = Number(trimmed);
  return isNaN(num) ? undefined : num;
}

export default function App() {
  const { projects, addProject, updateProject, deleteProject, getProjectById } =
    useProjects();

  const [filterState, setFilterState] = useState({
    search: "",
    statusFilter: "" as Status | "",
    sortOrder: "desc" as SortOrder,
  });

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredProjects = useFilteredProjects(projects, filterState);

  const hasActiveFilters =
    filterState.search.trim() !== "" || filterState.statusFilter !== "";

  const editingProject = editingId ? getProjectById(editingId) : null;
  const deleteConfirmProject = deleteConfirmId
    ? getProjectById(deleteConfirmId)
    : null;

  const handleOpenCreate = useCallback(() => {
    setEditingId(null);
    setFormModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((id: string) => {
    setEditingId(id);
    setFormModalOpen(true);
  }, []);

  const handleFormSubmit = useCallback(
    (data: ProjectFormData) => {
      const budget = parseBudget(data.budget);
      const payload = {
        name: data.name.trim(),
        owner: data.owner.trim(),
        status: data.status,
        budget,
      };

      if (editingId) {
        updateProject(editingId, payload);
      } else {
        addProject(payload);
      }
      setFormModalOpen(false);
      setEditingId(null);
    },
    [editingId, addProject, updateProject]
  );

  const handleDeleteClick = useCallback((id: string) => {
    setDeleteConfirmId(id);
  }, []);

  const handleDeleteConfirm = useCallback(() => {
    if (deleteConfirmId) {
      deleteProject(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  }, [deleteConfirmId, deleteProject]);

  const handleDeleteCancel = useCallback(() => {
    setDeleteConfirmId(null);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Project Board</h1>
        <button
          type="button"
          className="btn-create-header"
          onClick={handleOpenCreate}
        >
          + New Project
        </button>
      </header>

      <main className="app-main">
        <Filters
          filterState={filterState}
          onSearchChange={(value) =>
            setFilterState((prev) => ({ ...prev, search: value }))
          }
          onStatusFilterChange={(value) =>
            setFilterState((prev) => ({ ...prev, statusFilter: value }))
          }
          onSortOrderChange={(value) =>
            setFilterState((prev) => ({ ...prev, sortOrder: value }))
          }
        />

        <ProjectList
          projects={filteredProjects}
          onEdit={handleOpenEdit}
          onDelete={handleDeleteClick}
          onCreateClick={handleOpenCreate}
          hasActiveFilters={hasActiveFilters}
        />
      </main>

      <FormModal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingId(null);
        }}
        onSubmit={handleFormSubmit}
        project={editingProject}
      />

      <DeleteConfirmModal
        isOpen={deleteConfirmId !== null}
        projectName={deleteConfirmProject?.name ?? ""}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}
