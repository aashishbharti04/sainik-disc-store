import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-primary text-sm font-semibold">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground mt-2 max-w-sm">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <Link href="/" className={buttonVariants({ className: "mt-6" })}>
        Back to home
      </Link>
    </Container>
  );
}
