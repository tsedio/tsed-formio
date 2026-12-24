import { render, screen } from "@testing-library/react";

import { ChoiceSelect } from "./ChoicesSelect";

const payload = `x" data-xss="1"><img src="x" alt="xss">`;

describe("ChoiceSelect", () => {
  it("escapes option labels and values (no HTML injection)", () => {
    render(
      <div>
        <ChoiceSelect name='test' options={[{ label: payload, value: payload }]} />
      </div>
    );

    expect(screen.queryByRole("img")).toBeNull();

    // A label breaking out of its attribute would not come back whole
    const choice = screen.getByRole("option", { name: payload });

    expect(choice).toHaveAttribute("data-value", payload);
    expect(choice).toHaveTextContent(payload);
  });
});
