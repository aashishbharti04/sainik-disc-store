import { Film } from "lucide-react";
import { deleteDvdAction } from "@/server/actions/dvds";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DeleteButton } from "@/components/ui/delete-button";

export type DvdListItem = {
  id: string;
  model: string;
  company: string;
  version: number;
  price: number;
};

export function DvdList({ dvds }: { dvds: DvdListItem[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {dvds.map((dvd) => (
        <li
          key={dvd.id}
          className="group animate-fade-up border-border bg-card flex flex-col rounded-xl border p-5 transition-shadow hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
              <Film className="size-5" aria-hidden="true" />
            </span>
            <DeleteButton
              action={deleteDvdAction.bind(null, dvd.id)}
              label={`Delete ${dvd.model}`}
              confirmText={`Remove “${dvd.model}” from the inventory?`}
            />
          </div>
          <h3 className="mt-3 leading-tight font-semibold">{dvd.model}</h3>
          <p className="text-muted-foreground text-sm">{dvd.company}</p>
          <div className="mt-3 flex items-center justify-between">
            <Badge variant="secondary">v{dvd.version}</Badge>
            <span className="font-semibold tabular-nums">
              {formatINR(dvd.price)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
