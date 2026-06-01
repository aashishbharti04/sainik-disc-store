import * as React from "react";
import { cn } from "@/lib/utils";

/** A shimmering placeholder used while content loads. */
export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-muted relative overflow-hidden rounded-md", className)}
      aria-hidden="true"
      {...props}
    >
      <span className="animate-shimmer via-foreground/10 absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent to-transparent" />
    </div>
  );
}
