import { Disc3 } from "lucide-react";
import { GENRE_LABELS, type Genre } from "@/lib/constants";
import { deleteCdAction } from "@/server/actions/cds";
import { Badge } from "@/components/ui/badge";
import { DeleteButton } from "@/components/ui/delete-button";

export type CdListItem = {
  id: string;
  movieName: string;
  genre: Genre;
  language: string;
  yearOfRelease: number;
};

export function CdList({ cds }: { cds: CdListItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {cds.map((cd) => (
        <li
          key={cd.id}
          className="group animate-fade-up border-border bg-card flex flex-col rounded-xl border p-5 transition-shadow hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
              <Disc3 className="size-5" aria-hidden="true" />
            </span>
            <DeleteButton
              action={deleteCdAction.bind(null, cd.id)}
              label={`Delete ${cd.movieName}`}
              confirmText={`Remove “${cd.movieName}” from the catalog?`}
            />
          </div>
          <h3 className="mt-3 leading-tight font-semibold">{cd.movieName}</h3>
          <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-2 text-sm">
            <Badge variant="secondary">{GENRE_LABELS[cd.genre]}</Badge>
            <span>{cd.language}</span>
            <span aria-hidden="true">•</span>
            <span className="tabular-nums">{cd.yearOfRelease}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
