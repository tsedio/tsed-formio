import "../../../molecules/forms/select/all.ts";
import "../../../molecules/table/all.ts";

import { render, screen } from "@testing-library/react";

import { SubmissionsTable } from "./SubmissionsTable";

describe("SubmissionsTable", () => {
  it("renders without columns while the form is loading", () => {
    render(<SubmissionsTable data={[]} operations={[]} />);

    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("renders the columns of the form", () => {
    const form: any = { components: [{ type: "textfield", key: "firstName", label: "First name", input: true, tableView: true }] };

    render(<SubmissionsTable form={form} data={[{ data: { firstName: "Jane" } } as any]} operations={[]} />);

    expect(screen.getByText("First name")).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Jane" })).toBeInTheDocument();
  });
});
