"use client";

import { useActionState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { initialFormState, type FormState } from "@/lib/form";

type ResourceAction = (
  prev: FormState,
  formData: FormData,
) => Promise<FormState>;

/**
 * Shared wiring for the resource forms (CD, DVD, order): action state, a ref
 * for resetting on success, success/error toasts, and a field-error accessor.
 * Keeps the three forms DRY and consistent.
 */
export function useResourceForm(action: ResourceAction) {
  const [state, formAction] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      if (state.message) toast.success(state.message);
      formRef.current?.reset();
    } else if (state.status === "error" && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  const fieldError = (key: string) => state.errors?.[key]?.[0];

  return { state, formAction, formRef, fieldError };
}
