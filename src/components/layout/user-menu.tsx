import Link from "next/link";
import { LayoutDashboard, LogOut } from "lucide-react";
import { logoutAction } from "@/server/actions/auth";
import { initials } from "@/lib/utils";
import type { SessionUser } from "@/lib/auth/dal";

/**
 * Desktop account dropdown. Uses a native <details> element so it is
 * keyboard accessible and needs no client-side JavaScript.
 */
export function UserMenu({ user }: { user: SessionUser }) {
  return (
    <details className="group relative">
      <summary className="hover:bg-secondary flex cursor-pointer list-none items-center gap-2 rounded-full p-1 pr-2.5 transition-colors [&::-webkit-details-marker]:hidden">
        <span
          className="bg-primary/15 text-primary flex size-8 items-center justify-center rounded-full text-xs font-semibold"
          aria-hidden="true"
        >
          {initials(user.name)}
        </span>
        <span className="hidden text-sm font-medium sm:inline">
          {user.name.split(" ")[0]}
        </span>
      </summary>
      <div className="animate-fade-up border-border bg-popover text-popover-foreground absolute right-0 z-50 mt-2 w-56 rounded-lg border p-1 shadow-lg">
        <div className="border-border border-b px-3 py-2">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="text-muted-foreground truncate text-xs">
            @{user.username}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="hover:bg-secondary mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors"
        >
          <LayoutDashboard className="size-4" aria-hidden="true" />
          Dashboard
        </Link>
        <form action={logoutAction}>
          <button
            type="submit"
            className="text-destructive hover:bg-destructive/10 flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Log out
          </button>
        </form>
      </div>
    </details>
  );
}
