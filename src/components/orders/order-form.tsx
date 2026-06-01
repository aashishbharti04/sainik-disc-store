"use client";

import { createOrderAction } from "@/server/actions/orders";
import { useResourceForm } from "@/lib/use-resource-form";
import { PRODUCT_TYPES, PRODUCT_TYPE_LABELS } from "@/lib/constants";
import { FormField } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { SubmitButton } from "@/components/ui/submit-button";

export function OrderForm() {
  const {
    formAction,
    formRef,
    fieldError: error,
  } = useResourceForm(createOrderAction);

  return (
    <form ref={formRef} action={formAction} className="space-y-4" noValidate>
      <FormField
        label="Customer name"
        htmlFor="customerName"
        error={error("customerName")}
        required
      >
        <Input
          id="customerName"
          name="customerName"
          autoComplete="name"
          placeholder="e.g. Riya Sharma"
          aria-invalid={Boolean(error("customerName"))}
          aria-describedby={
            error("customerName") ? "customerName-error" : undefined
          }
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Age" htmlFor="age" error={error("age")} required>
          <Input
            id="age"
            name="age"
            type="number"
            inputMode="numeric"
            min={1}
            max={120}
            placeholder="e.g. 24"
            aria-invalid={Boolean(error("age"))}
            aria-describedby={error("age") ? "age-error" : undefined}
          />
        </FormField>

        <FormField
          label="Mobile number"
          htmlFor="mobileNumber"
          error={error("mobileNumber")}
          required
        >
          <Input
            id="mobileNumber"
            name="mobileNumber"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit number"
            aria-invalid={Boolean(error("mobileNumber"))}
            aria-describedby={
              error("mobileNumber") ? "mobileNumber-error" : undefined
            }
          />
        </FormField>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Product"
          htmlFor="productType"
          error={error("productType")}
          required
        >
          <Select id="productType" name="productType" defaultValue="CD">
            {PRODUCT_TYPES.map((p) => (
              <option key={p} value={p}>
                {PRODUCT_TYPE_LABELS[p]}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Rating"
          htmlFor="rating"
          error={error("rating")}
          hint="Optional — how was your experience?"
        >
          <Select id="rating" name="rating" defaultValue="">
            <option value="">No rating</option>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {"★".repeat(r)} ({r})
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <SubmitButton pendingText="Placing order…">Place order</SubmitButton>
    </form>
  );
}
