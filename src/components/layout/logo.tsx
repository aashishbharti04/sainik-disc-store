import Link from "next/link";
import { Disc3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 rounded-md font-semibold",
        className,
      )}
      aria-label={`${siteConfig.name} — home`}
    >
      <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-lg shadow-sm transition-transform group-hover:rotate-12">
        <Disc3 className="size-5" aria-hidden="true" />
      </span>
      <span className="text-base leading-none tracking-tight">
        {siteConfig.shortName}
        <span className="text-primary">.</span>
      </span>
    </Link>
  );
}
