# Project Board

A React + TypeScript CRUD application for managing projects with filters, search, and localStorage persistence.

## Features

- **CRUD operations**: Create, edit, and delete projects
- **Search**: Filter by project name or owner
- **Status filter**: Filter by Planned, In Progress, or Done
- **Sort**: Sort by creation date (newest/oldest first)
- **View modes**: Switch between card grid and table view
- **Validation**: Inline form errors (required fields, budget ≥ 0)
- **Delete confirmation**: Confirm before deleting a project
- **Empty state**: Friendly message when no projects exist
- **Persistence**: Data saved to localStorage

## Data Model

```typescript
type Status = "Planned" | "In Progress" | "Done";

interface Project {
  id: string;
  name: string;
  owner: string;
  status: Status;
  budget?: number;
  createdAt: string;
}
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── DeleteConfirmModal/
│   │   ├── DeleteConfirmModal.tsx
│   │   ├── DeleteConfirmModal.css
│   │   └── index.ts
│   ├── EmptyState/
│   │   ├── EmptyState.tsx
│   │   ├── EmptyState.css
│   │   └── index.ts
│   ├── Filters/
│   │   ├── Filters.tsx      # Search, status filter, sort
│   │   ├── Filters.css
│   │   └── index.ts
│   ├── FormModal/
│   │   ├── FormModal.tsx    # Create/Edit form with validation
│   │   ├── FormModal.css
│   │   └── index.ts
│   ├── ProjectCard/
│   │   ├── ProjectCard.tsx  # Card view item
│   │   ├── ProjectCard.css
│   │   └── index.ts
│   ├── ProjectList/
│   │   ├── ProjectList.tsx  # List container + view toggle
│   │   ├── ProjectList.css
│   │   └── index.ts
│   └── ProjectTable/
│       ├── ProjectTable.tsx # Table view
│       ├── ProjectTable.css
│       └── index.ts
├── hooks/
│   ├── useProjects.ts       # CRUD + localStorage
│   └── useFilteredProjects.ts
├── types/
│   └── index.ts
├── utils/
│   └── validation.ts
├── App.tsx
└── main.tsx
```

## Build

```bash
npm run build
npm run preview
```
