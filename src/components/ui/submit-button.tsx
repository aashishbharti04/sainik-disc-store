"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button, type ButtonProps } from "./button";

/**
 * A submit button that automatically shows a spinner and disables itself
 * while its parent <form> is pending. Must be rendered inside the form.
 */
export function SubmitButton({
  children,
  pendingText,
  ...props
}: ButtonProps & { pendingText?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} aria-busy={pending} {...props}>
      {pending && (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      )}
      {pending ? (pendingText ?? children) : children}
    </Button>
  );
}
