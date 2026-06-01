import type { z } from "zod";

/**
 * Shared shape returned by every server action to its form, designed for
 * React's `useActionState`. Keeps client form handling uniform: read
 * `state.status` for the banner and `state.errors[field]` for inline errors.
 */
export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Field-level validation messages, keyed by input name. */
  errors?: Record<string, string[]>;
  /** Echoes back submitted values so inputs can repopulate after an error. */
  values?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };

/** Convert a ZodError into the `errors` map keyed by field name. */
export function toFieldErrors(error: z.ZodError): Record<string, string[]> {
  const errors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    (errors[key] ??= []).push(issue.message);
  }
  return errors;
}

/** Fields that must never be echoed back to the client after a failed submit. */
const SENSITIVE_FIELDS = new Set(["password", "confirmPassword"]);

/**
 * Collect a FormData object into a plain string record so a form can
 * repopulate after a validation error. Sensitive fields (passwords) are
 * deliberately excluded. These values are rendered in JSX, which React
 * escapes by default, so they are safe against XSS.
 */
export function formDataToValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !SENSITIVE_FIELDS.has(key)) {
      values[key] = value;
    }
  }
  return values;
}
