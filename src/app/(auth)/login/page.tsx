import type { Metadata } from "next";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to the Sainik Disc Store dashboard.",
};

export default function LoginPage() {
  return (
    <Card className="animate-fade-up shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>
          Log in to manage the catalog and online orders.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <LoginForm />
        <p className="bg-muted/60 text-muted-foreground rounded-md px-3 py-2 text-center text-xs">
          Demo account —{" "}
          <span className="text-foreground font-medium">admin</span> /{" "}
          <span className="text-foreground font-medium">admin123</span>
        </p>
      </CardContent>
      <CardFooter className="text-muted-foreground justify-center gap-1 text-sm">
        New here?
        <Link
          href="/signup"
          className="text-primary font-medium hover:underline"
        >
          Create an account
        </Link>
      </CardFooter>
    </Card>
  );
}
