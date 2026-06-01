"use client";

import { Trash2 } from "lucide-react";
import { Button } from "./button";

/**
 * A small destructive icon button that submits a (bound) server action,
 * guarded by a native confirmation prompt.
 */
export function DeleteButton({
  action,
  label = "Delete",
  confirmText = "Delete this item? This cannot be undone.",
}: {
  action: (formData: FormData) => void | Promise<void>;
  label?: string;
  confirmText?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
    >
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        aria-label={label}
        className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive size-8"
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
