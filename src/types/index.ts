export type Status = "Planned" | "In Progress" | "Done";

export interface Project {
  id: string;
  name: string;
  owner: string;
  status: Status;
  budget?: number;
  createdAt: string;
}

export type SortOrder = "asc" | "desc";

export interface ProjectFormData {
  name: string;
  owner: string;
  status: Status;
  budget: string;
}

export interface FormErrors {
  name?: string;
  owner?: string;
  budget?: string;
}
