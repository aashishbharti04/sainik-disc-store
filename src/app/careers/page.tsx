import type { Metadata } from "next";
import { Briefcase, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Job opportunities at Sainik Disc Store — store, inventory and engineering roles.",
};

const roles = [
  {
    title: "Store Associate",
    type: "Full-time",
    location: "On-site · Chennai",
    description:
      "Help customers discover titles, handle orders and keep the catalog tidy.",
  },
  {
    title: "Inventory Coordinator",
    type: "Full-time",
    location: "On-site · Chennai",
    description:
      "Own DVD stock levels, pricing and supplier coordination end to end.",
  },
  {
    title: "Frontend Engineer",
    type: "Remote",
    location: "Remote · India",
    description:
      "Build delightful, accessible interfaces with Next.js and TypeScript.",
  },
];

export default function CareersPage() {
  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="Careers"
        description="Join the team behind Sainik Disc Store. We’re a small crew that cares about craft and customers."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((role) => (
          <Card key={role.title} className="flex flex-col">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">
                {role.type}
              </Badge>
              <CardTitle className="mt-2 flex items-center gap-2">
                <Briefcase className="text-primary size-4" aria-hidden="true" />
                {role.title}
              </CardTitle>
              <CardDescription className="flex items-center gap-1.5">
                <MapPin className="size-3.5" aria-hidden="true" />
                {role.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground mt-auto text-sm">
              {role.description}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-secondary/40">
        <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
          <h2 className="text-lg font-semibold">Don’t see your role?</h2>
          <p className="text-muted-foreground max-w-md text-sm">
            We’re always happy to hear from passionate people. Send a note to{" "}
            <a
              href="mailto:careers@sainikdisc.example"
              className="text-primary font-medium hover:underline"
            >
              careers@sainikdisc.example
            </a>{" "}
            and tell us what you’d love to work on.
          </p>
        </CardContent>
      </Card>
    </Container>
  );
}
