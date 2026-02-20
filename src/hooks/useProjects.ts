import { useState, useEffect, useCallback } from "react";
import type { Project } from "../types";

const STORAGE_KEY = "project-board-projects";

function loadFromStorage(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Project[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => loadFromStorage());

  useEffect(() => {
    saveToStorage(projects);
  }, [projects]);

  const addProject = useCallback((project: Omit<Project, "id" | "createdAt">) => {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [...prev, newProject]);
    return newProject.id;
  }, []);

  const updateProject = useCallback((id: string, updates: Partial<Omit<Project, "id" | "createdAt">>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const getProjectById = useCallback(
    (id: string): Project | undefined => {
      return projects.find((p) => p.id === id);
    },
    [projects]
  );

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
    getProjectById,
  };
}
