"use client";

import { useActionState } from "react";
import { loginAction } from "@/server/actions/auth";
import { initialFormState } from "@/lib/form";
import { FormField } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { FormBanner } from "@/components/ui/form-banner";
import { SubmitButton } from "@/components/ui/submit-button";

export function LoginForm() {
  const [state, action] = useActionState(loginAction, initialFormState);
  const error = (key: string) => state.errors?.[key]?.[0];

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.status === "error" && state.message && (
        <FormBanner status="error" message={state.message} />
      )}

      <FormField
        label="Username"
        htmlFor="username"
        error={error("username")}
        required
      >
        <Input
          id="username"
          name="username"
          autoComplete="username"
          placeholder="admin"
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
          autoComplete="current-password"
          placeholder="••••••••"
          aria-invalid={Boolean(error("password"))}
          aria-describedby={error("password") ? "password-error" : undefined}
        />
      </FormField>

      <SubmitButton className="w-full" size="lg" pendingText="Signing in…">
        Log in
      </SubmitButton>
    </form>
  );
}
