import type { Metadata } from "next";
import { Film } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth/dal";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { DvdForm } from "@/components/dvds/dvd-form";
import { DvdList } from "@/components/dvds/dvd-list";

export const metadata: Metadata = {
  title: "DVD inventory",
  description: "Manage DVD models, companies, versions and pricing.",
};

export default async function DvdsPage() {
  await requireUser();
  const dvds = await prisma.dvd.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="DVD inventory"
        description="Add DVD products and track models, companies, versions and pricing."
      >
        <Badge variant="secondary">{dvds.length} total</Badge>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="h-fit lg:col-span-1">
          <CardHeader>
            <CardTitle>Add a DVD</CardTitle>
            <CardDescription>
              New products appear instantly below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DvdForm />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {dvds.length === 0 ? (
            <EmptyState
              icon={<Film />}
              title="No DVDs yet"
              description="Add your first DVD using the form to start building the inventory."
            />
          ) : (
            <DvdList dvds={dvds} />
          )}
        </div>
      </div>
    </Container>
  );
}
