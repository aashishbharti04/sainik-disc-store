import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("renders the title, description and action", () => {
    render(
      <EmptyState
        title="No CDs yet"
        description="Add your first CD."
        action={<button type="button">Add CD</button>}
      />,
    );

    expect(
      screen.getByRole("heading", { name: "No CDs yet" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Add your first CD.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add CD" })).toBeInTheDocument();
  });

  it("renders without an optional description", () => {
    render(<EmptyState title="Nothing here" />);
    expect(
      screen.getByRole("heading", { name: "Nothing here" }),
    ).toBeInTheDocument();
  });
});
