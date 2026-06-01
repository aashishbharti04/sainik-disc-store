"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/config/site";

export function NavLinks({
  items,
  variant = "desktop",
  onNavigate,
}: {
  items: NavItem[];
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {items.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "text-muted-foreground hover:text-foreground rounded-md font-medium transition-colors",
              variant === "desktop"
                ? "px-3 py-2 text-sm"
                : "hover:bg-secondary px-3 py-2.5 text-base",
              active &&
                (variant === "desktop"
                  ? "text-foreground"
                  : "bg-secondary text-foreground"),
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </>
  );
}
