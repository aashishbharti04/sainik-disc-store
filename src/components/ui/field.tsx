import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

/**
 * Wraps a labelled form control with optional hint and error text.
 * Pair with `id`, `aria-invalid` and `aria-describedby={`${id}-error`}`
 * on the control for full accessibility.
 */
export function FormField({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && (
          <span className="text-destructive ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      {children}
      {hint && !error && (
        <p className="text-muted-foreground text-xs">{hint}</p>
      )}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-destructive text-xs font-medium"
        >
          {error}
        </p>
      )}
    </div>
  );
}
