import { render, waitFor } from "@testing-library/react";

import { useFormBuilder, type UseFormBuilderProps } from "./useFormBuilder";

const builders: any[] = [];

vi.mock("@formio/js", () => ({
  FormBuilder: class {
    listeners: Record<string, Function> = {};
    form: any;
    ready: Promise<any>;

    constructor(_el: Element, form: any) {
      this.form = form;
      this.ready = Promise.resolve(this);
      builders.push(this);
    }

    on(event: string, cb: Function) {
      this.listeners[event] = cb;
    }

    destroy() {}
  }
}));

function Builder(props: UseFormBuilderProps) {
  const ref = useFormBuilder(props);

  return (
    <div ref={ref}>
      <div />
    </div>
  );
}

describe("useFormBuilder", () => {
  it("calls the latest on* event props and onChange", async () => {
    const first = vi.fn();
    const onAddComponent = vi.fn();
    const onChange = vi.fn();
    const { rerender } = render(<Builder components={[]} display='form' onAddComponent={first} onChange={vi.fn()} />);

    await waitFor(() => expect(builders).toHaveLength(1));
    rerender(<Builder components={[]} display='form' onAddComponent={onAddComponent} onChange={onChange} />);

    builders[0].form.components = [{ key: "a" }];
    builders[0].listeners.addComponent({ key: "a" });

    expect(first).not.toHaveBeenCalled();
    expect(onAddComponent).toHaveBeenCalledWith({ key: "a" });
    expect(onChange).toHaveBeenCalledWith([{ key: "a" }]);
  });
});
