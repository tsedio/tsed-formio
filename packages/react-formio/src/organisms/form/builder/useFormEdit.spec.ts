import { act, renderHook } from "@testing-library/react";

import { useFormEdit } from "./useFormEdit";

describe("useFormEdit", () => {
  it("keeps the latest title when a callback from the first render changes the components", () => {
    const { result } = renderHook(() => useFormEdit({ form: { _id: "1", title: "A", display: "form", components: [] } }));
    // The builder keeps the setChange of its first render
    const firstSetChange = result.current.setChange;

    act(() => result.current.setChange("title", "B"));
    act(() => firstSetChange("components", [{ key: "a" }]));

    expect(result.current.form).toMatchObject({ title: "B", components: [{ key: "a" }] });
  });
});
