import type { Metadata } from "next";
import { Disc3 } from "lucide-react";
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
import { CdForm } from "@/components/cds/cd-form";
import { CdList } from "@/components/cds/cd-list";

export const metadata: Metadata = {
  title: "CD catalog",
  description: "Browse and manage CD movie titles by genre, language and year.",
};

export default async function CdsPage() {
  await requireUser();
  const cds = await prisma.cd.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="CD catalog"
        description="Add movie titles and keep the catalog organised by genre, language and release year."
      >
        <Badge variant="secondary">{cds.length} total</Badge>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="h-fit lg:col-span-1">
          <CardHeader>
            <CardTitle>Add a CD</CardTitle>
            <CardDescription>
              New titles appear instantly below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CdForm />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {cds.length === 0 ? (
            <EmptyState
              icon={<Disc3 />}
              title="No CDs yet"
              description="Add your first CD using the form to start building the catalog."
            />
          ) : (
            <CdList cds={cds} />
          )}
        </div>
      </div>
    </Container>
  );
}
