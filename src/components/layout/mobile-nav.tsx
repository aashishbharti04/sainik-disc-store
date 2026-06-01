"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLinks } from "./nav-links";
import type { NavItem } from "@/config/site";

/**
 * Hamburger menu for small screens. The auth/account actions are passed in
 * as `children` (server-rendered) so this stays a thin client component.
 */
export function MobileNav({
  items,
  children,
}: {
  items: NavItem[];
  children?: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const close = React.useCallback(() => setOpen(false), []);

  // Close the menu on Escape for keyboard users.
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-up border-border bg-background/95 absolute inset-x-0 top-16 z-50 origin-top border-b shadow-lg backdrop-blur"
        >
          <nav className="flex flex-col gap-1 p-4">
            <NavLinks items={items} variant="mobile" onNavigate={close} />
            <div
              className="border-border mt-3 flex flex-col gap-2 border-t pt-4"
              onClick={close}
            >
              {children}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
