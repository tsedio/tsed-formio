import Choices from "choices.js";
import isEqual from "lodash/isEqual";
import { useEffect, useRef } from "react";

import { registerComponent } from "../../../../registries/components";
import { cleanFormControlProps } from "../../form-control/FormControl";
import type { InputTagsProps } from "../InputTags.interface";

export function useChoiceTags<Data = string>(props: InputTagsProps<Data>) {
  const { value, onChange, name = "", delimiter, customProperties, ...otherProps } = props;
  const ref = useRef<HTMLInputElement | null>(null);
  const instanceRef = useRef<Choices | null>(null);
  // Listeners are added once: they read the latest name and onChange from this ref
  const latest = useRef({ name, onChange });
  latest.current = { name, onChange };
  // Choices fires addItem/removeItem for programmatic changes too: ignore them while syncing `value`
  const syncing = useRef(false);

  const sync = (instance: Choices, values: Data[] = []) => {
    syncing.current = true;
    instance.removeActiveItems();
    instance.setValue(values as string[]);
    syncing.current = false;
  };

  useEffect(() => {
    if (ref.current) {
      const instance = new Choices(ref.current!, {
        duplicateItemsAllowed: false,
        ...customProperties,
        delimiter,
        editItems: true,
        removeItemButton: true
      });

      sync(instance, value);

      instanceRef.current = instance;

      // The event only carries the added or removed item: send the whole list the instance holds
      const emit = () => {
        if (!syncing.current) {
          latest.current.onChange?.(latest.current.name, instance.getValue(true) as Data[]);
        }
      };

      instance.passedElement.element.addEventListener("addItem", emit);
      instance.passedElement.element.addEventListener("removeItem", emit);
    }

    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy();
      }
    };
  }, [delimiter]);

  useEffect(() => {
    const instance = instanceRef.current;

    if (instance && !isEqual(instance.getValue(true), value || [])) {
      sync(instance, value);
    }
  }, [value]);

  return {
    otherProps: {
      ...otherProps,
      name
    },
    ref,
    instanceRef
  };
}

export function ChoicesTags<Data = string>(props: InputTagsProps<Data>) {
  const { ref, otherProps } = useChoiceTags<Data>(props);

  return <input type='text' {...cleanFormControlProps(otherProps)} ref={ref} />;
}

registerComponent("InputTags.choicesjs", ChoicesTags);
