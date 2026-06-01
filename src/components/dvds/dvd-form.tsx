"use client";

import { createDvdAction } from "@/server/actions/dvds";
import { useResourceForm } from "@/lib/use-resource-form";
import { FormField } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function DvdForm() {
  const {
    formAction,
    formRef,
    fieldError: error,
  } = useResourceForm(createDvdAction);

  return (
    <form ref={formRef} action={formAction} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Model"
          htmlFor="model"
          error={error("model")}
          required
        >
          <Input
            id="model"
            name="model"
            placeholder="e.g. SVD-100"
            aria-invalid={Boolean(error("model"))}
            aria-describedby={error("model") ? "model-error" : undefined}
          />
        </FormField>

        <FormField
          label="Company"
          htmlFor="company"
          error={error("company")}
          required
        >
          <Input
            id="company"
            name="company"
            placeholder="e.g. Sony"
            aria-invalid={Boolean(error("company"))}
            aria-describedby={error("company") ? "company-error" : undefined}
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Version"
          htmlFor="version"
          error={error("version")}
          required
        >
          <Input
            id="version"
            name="version"
            type="number"
            inputMode="numeric"
            min={1}
            defaultValue={1}
            aria-invalid={Boolean(error("version"))}
            aria-describedby={error("version") ? "version-error" : undefined}
          />
        </FormField>

        <FormField
          label="Price (₹)"
          htmlFor="price"
          error={error("price")}
          required
        >
          <Input
            id="price"
            name="price"
            type="number"
            inputMode="numeric"
            min={0}
            placeholder="e.g. 4999"
            aria-invalid={Boolean(error("price"))}
            aria-describedby={error("price") ? "price-error" : undefined}
          />
        </FormField>
      </div>

      <SubmitButton pendingText="Adding…">Add DVD</SubmitButton>
    </form>
  );
}
