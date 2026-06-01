"use client";

import { createCdAction } from "@/server/actions/cds";
import { useResourceForm } from "@/lib/use-resource-form";
import { GENRES, GENRE_LABELS, MIN_RELEASE_YEAR } from "@/lib/constants";
import { FormField } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { SubmitButton } from "@/components/ui/submit-button";

export function CdForm() {
  const {
    formAction,
    formRef,
    fieldError: error,
  } = useResourceForm(createCdAction);
  const currentYear = new Date().getFullYear();

  return (
    <form ref={formRef} action={formAction} className="space-y-4" noValidate>
      <FormField
        label="Movie name"
        htmlFor="movieName"
        error={error("movieName")}
        required
      >
        <Input
          id="movieName"
          name="movieName"
          placeholder="e.g. 3 Idiots"
          aria-invalid={Boolean(error("movieName"))}
          aria-describedby={error("movieName") ? "movieName-error" : undefined}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Genre"
          htmlFor="genre"
          error={error("genre")}
          required
        >
          <Select
            id="genre"
            name="genre"
            defaultValue="ACTION"
            aria-invalid={Boolean(error("genre"))}
          >
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {GENRE_LABELS[g]}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField
          label="Language"
          htmlFor="language"
          error={error("language")}
          required
        >
          <Input
            id="language"
            name="language"
            placeholder="e.g. Hindi"
            aria-invalid={Boolean(error("language"))}
            aria-describedby={error("language") ? "language-error" : undefined}
          />
        </FormField>
      </div>

      <FormField
        label="Year of release"
        htmlFor="yearOfRelease"
        error={error("yearOfRelease")}
        required
      >
        <Input
          id="yearOfRelease"
          name="yearOfRelease"
          type="number"
          inputMode="numeric"
          min={MIN_RELEASE_YEAR}
          max={currentYear + 1}
          defaultValue={currentYear}
          aria-invalid={Boolean(error("yearOfRelease"))}
          aria-describedby={
            error("yearOfRelease") ? "yearOfRelease-error" : undefined
          }
        />
      </FormField>

      <SubmitButton pendingText="Adding…">Add CD</SubmitButton>
    </form>
  );
}
