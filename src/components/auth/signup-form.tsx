"use client";

import { useActionState } from "react";
import { signupAction } from "@/server/actions/auth";
import { initialFormState } from "@/lib/form";
import { FormField } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormBanner } from "@/components/ui/form-banner";
import { SubmitButton } from "@/components/ui/submit-button";

export function SignupForm() {
  const [state, action] = useActionState(signupAction, initialFormState);
  const error = (key: string) => state.errors?.[key]?.[0];

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.status === "error" && state.message && (
        <FormBanner status="error" message={state.message} />
      )}

      <FormField
        label="Full name"
        htmlFor="name"
        error={error("name")}
        required
      >
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Asur Singh"
          defaultValue={state.values?.name}
          aria-invalid={Boolean(error("name"))}
          aria-describedby={error("name") ? "name-error" : undefined}
        />
      </FormField>

      <FormField
        label="Username"
        htmlFor="username"
        error={error("username")}
        hint="Letters, numbers and underscores only."
        required
      >
        <Input
          id="username"
          name="username"
          autoComplete="username"
          placeholder="asur_singh"
          defaultValue={state.values?.username}
          aria-invalid={Boolean(error("username"))}
          aria-describedby={error("username") ? "username-error" : undefined}
        />
      </FormField>

      <FormField
        label="Password"
        htmlFor="password"
        error={error("password")}
        required
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 6 characters"
          aria-invalid={Boolean(error("password"))}
          aria-describedby={error("password") ? "password-error" : undefined}
        />
      </FormField>

      <FormField
        label="Confirm password"
        htmlFor="confirmPassword"
        error={error("confirmPassword")}
        required
      >
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          aria-invalid={Boolean(error("confirmPassword"))}
          aria-describedby={
            error("confirmPassword") ? "confirmPassword-error" : undefined
          }
        />
      </FormField>

      <SubmitButton
        className="w-full"
        size="lg"
        pendingText="Creating account…"
      >
        Create account
      </SubmitButton>
    </form>
  );
}
