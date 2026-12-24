import { FormBuilder as FormioFormBuilder } from "@formio/js";
import cloneDeep from "lodash/cloneDeep";
import { useEffect, useRef, useState } from "react";

import type { ComponentType, FormBuilderOptions, FormType } from "../../../interfaces";

interface BuilderConstructor {
  new (element: HTMLDivElement, form: FormType, options: FormBuilderOptions): FormioFormBuilder;
}

const EVENTS = [
  "addComponent",
  "updateComponent",
  "removeComponent",
  "saveComponent",
  "cancelComponent",
  "moveComponent",
  "editComponent",
  "editJson",
  "copyComponent",
  "pasteComponent"
];

const EVENTS_CHANGE = ["addComponent", "saveComponent", "updateComponent", "removeComponent"];

async function createBuilder(el: Element, { components = [], display, options, onChange, eventsRef }: any): Promise<FormioFormBuilder> {
  const form = {
    display,
    components: [...components]
  };

  const builder = await new FormioFormBuilder(el as HTMLElement, form, { ...options }).ready;

  const handleEvent = (event: string) => {
    return (...args: any[]) => {
      // "addComponent" is passed as the onAddComponent prop
      eventsRef.current[`on${event[0].toUpperCase()}${event.slice(1)}`]?.(...args);

      if (EVENTS_CHANGE.includes(event)) {
        onChange(builder.form.components);
      }
    };
  };

  EVENTS.forEach((event) => builder.on(event, handleEvent(event)));

  return builder;
}

export interface FormBuilderEvents {
  onAddComponent?: Function;
  onRemoveComponent?: Function;
  onCancelComponent?: Function;
  onMoveComponent?: Function;
  onEditJson?: Function;
  onCopyComponent?: Function;
  onPasteComponent?: Function;
  onBuilderReady?: (builder: FormioFormBuilder) => void;
  onChange?: (components: ComponentType[]) => void;
  onSaveComponent?: (
    component: ComponentType,
    original: ComponentType,
    parent: ComponentType,
    path: string,
    index: number,
    isNew: boolean,
    originalComponentSchema: ComponentType
  ) => void;
  onEditComponent?: (component: ComponentType) => void;
  onUpdateComponent?: (component: ComponentType) => void;
  onDeleteComponent?: (component: ComponentType, parent: ComponentType, path: string, index: number) => void;
}

export interface UseFormBuilderProps extends FormBuilderEvents {
  Builder?: BuilderConstructor;
  components: ComponentType[];
  display?: string;
  options?: FormBuilderOptions;
}

export function useFormBuilder({ components, display, options = {}, onBuilderReady, onChange, ...props }: UseFormBuilderProps) {
  const renderElement = useRef<HTMLDivElement>(null);
  const builderRef = useRef<FormioFormBuilder | null>(null);
  const [currentComponents, setCurrentComponents] = useState<ComponentType[]>(cloneDeep(components));
  const events = Object.fromEntries(Object.entries(props).filter(([key]) => key.startsWith("on")));
  // The builder is created once and keeps its listeners: they must call the latest onChange, not the first one
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const eventsRef = useRef(events);
  eventsRef.current = events;

  useEffect(() => {
    async function initializeBuilder() {
      if (!renderElement.current) {
        console.warn("FormBuilder render element not found, cannot render builder.");
        return;
      }

      builderRef.current = await createBuilder(renderElement.current.firstChild as Element, {
        display,
        options: { ...options },
        components: cloneDeep(components),
        onChange: handleComponentsChange,
        eventsRef
      });

      onBuilderReady && onBuilderReady(builderRef.current);
    }

    initializeBuilder().catch((er) => {
      console.error(er);
    });

    return () => {
      builderRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (builderRef.current) {
      if (display !== (builderRef.current.form as FormType).display) {
        createBuilder(renderElement.current!.firstChild as Element, {
          display,
          options: { ...options },
          components: cloneDeep(components),
          onChange: handleComponentsChange,
          eventsRef
        })
          .then((builder) => {
            builderRef.current = builder;
            onBuilderReady && onBuilderReady(builderRef.current);
          })
          .catch((er) => {
            console.error({
              event: "FORM_BUILDER_RECREATE_ERROR",
              message: er.message,
              stack: er.stack
            });
          });
      } else if (components !== currentComponents) {
        builderRef.current.form = {
          display,
          components
        };
      }
    }
  }, [display, components]);

  const handleComponentsChange = (newComponents: ComponentType[]) => {
    setCurrentComponents(newComponents);
    onChangeRef.current?.(newComponents);
  };
  return renderElement;
}
