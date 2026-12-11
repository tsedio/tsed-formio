import clsx from "clsx";
import { PropsWithChildren, useState } from "react";

import { InputText } from "../../molecules/forms/input-text/InputText";
import { Modal, ModalProps } from "../../molecules/modal/Modal";
import { iconClass } from "../../utils/iconClass";

function RemoveModalFooter({ value, valueToCompare, onSubmit, onClose, i18n = (f: string) => f }: ModalProps) {
  return (
    <div className={"flex items-center justify-center bg-white formio-actions"}>
      <button data-testid='customCloseModal' className={"btn btn-outline-dark formio-action"} onClick={onClose}>
        {i18n("Cancel")}
      </button>
      <button
        disabled={valueToCompare !== value}
        data-testid='customSubmitModal'
        className={"btn btn-danger formio-action"}
        onClick={(e) => {
          if (valueToCompare === value) {
            onSubmit(e);
          }
        }}
      >
        <i className={clsx(iconClass(undefined, "trash"), "formio-action-icon")} />
        {i18n("Remove")}
      </button>
    </div>
  );
}

export interface RemoveModalProps extends ModalProps {
  valueToCompare: string;
  itemType?: string;
  i18n?: (f: string) => string;
  maxWidth?: string;
}

export function RemoveModal({ maxWidth = "300px", children, ...props }: PropsWithChildren<RemoveModalProps>) {
  const { i18n = (f) => f } = props;
  const [value, setValue] = useState();

  return (
    <Modal
      {...props}
      className={clsx(props.className, "formio-dialog-theme-remove")}
      style={{ maxWidth }}
      title={`Drop ${props.itemType?.toLowerCase()}`}
      value={value}
      footer={RemoveModalFooter}
    >
      <div className='remove-modal-body'>
        <div className='remove-modal-message'>
          {children}
          {i18n("To drop")} <strong>{props.valueToCompare}</strong>,&nbsp;
          {i18n("type the")}&nbsp;
          <strong>&quot;{props.itemType?.toLowerCase()}&quot;</strong>&nbsp;
          {i18n("name")} <strong>&quot;{props.valueToCompare}&quot;</strong>.
        </div>
        <InputText name='remove' value={value} onChange={(name, value) => setValue(value)} />
      </div>
    </Modal>
  );
}
