import { act, render } from "@testing-library/react";
import type Choices from "choices.js";

import { useChoiceTags } from "./ChoicesTags";

let instance: Choices;

function Tags(props: { value: string[]; onChange: (name: string, value: string[]) => void }) {
  const { ref, instanceRef } = useChoiceTags({ name: "tags", ...props } as any);

  instance = instanceRef.current!;

  return <input type='text' ref={ref} />;
}

function setup(value: string[]) {
  const onChange = vi.fn();
  const view = render(
    <div>
      <Tags value={value} onChange={onChange} />
    </div>
  );
  const rerender = (value: string[]) =>
    view.rerender(
      <div>
        <Tags value={value} onChange={onChange} />
      </div>
    );

  return { onChange, rerender };
}

// setValue/removeActiveItemsByValue fire the same addItem/removeItem events as a user adding or removing a tag
describe("useChoiceTags", () => {
  it("sends the whole list when a tag is added or removed", () => {
    const { onChange, rerender } = setup(["a"]);

    rerender(["a"]);
    act(() => {
      instance.setValue(["b"]);
    });
    expect(onChange).toHaveBeenLastCalledWith("tags", ["a", "b"]);

    act(() => {
      instance.removeActiveItemsByValue("a");
    });
    expect(onChange).toHaveBeenLastCalledWith("tags", ["b"]);
  });

  it("follows value changes made after mount (undo, reset) without calling onChange", () => {
    const { onChange, rerender } = setup(["a"]);

    rerender([]);

    expect(onChange).not.toHaveBeenCalled();
    expect(instance.getValue(true)).toEqual([]);
  });
});
