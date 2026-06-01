import Link from "next/link";
import { LogOut } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/dal";
import { logoutAction } from "@/server/actions/auth";
import { mainNav } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "./container";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="border-border bg-background/80 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40 w-full border-b backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            <NavLinks items={mainNav} />
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          {/* Desktop account / auth actions */}
          <div className="hidden items-center gap-1.5 md:flex">
            {user ? (
              <UserMenu user={user} />
            ) : (
              <>
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "ghost", size: "sm" })}
                >
                  Log in
                </Link>
                <Link href="/signup" className={buttonVariants({ size: "sm" })}>
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu */}
          <MobileNav items={mainNav}>
            {user ? (
              <>
                <p className="text-muted-foreground px-3 text-sm">
                  Signed in as{" "}
                  <span className="text-foreground font-medium">
                    {user.name}
                  </span>
                </p>
                <Link
                  href="/dashboard"
                  className={buttonVariants({ variant: "outline" })}
                >
                  Dashboard
                </Link>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className={buttonVariants({
                      variant: "ghost",
                      className: "text-destructive w-full justify-start",
                    })}
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    Log out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "outline" })}
                >
                  Log in
                </Link>
                <Link href="/signup" className={buttonVariants({})}>
                  Sign up
                </Link>
              </>
            )}
          </MobileNav>
        </div>
      </Container>
    </header>
  );
}
