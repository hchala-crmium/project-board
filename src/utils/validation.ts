import type { FormErrors } from "../types";

interface FormValues {
  name: string;
  owner: string;
  budget: string;
}

export function validateProjectForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.owner.trim()) {
    errors.owner = "Owner is required";
  }

  const budgetNum = values.budget.trim() === "" ? undefined : Number(values.budget);
  if (budgetNum !== undefined && (isNaN(budgetNum) || budgetNum < 0)) {
    errors.budget = "Budget must be a number >= 0";
  }

  return errors;
}
