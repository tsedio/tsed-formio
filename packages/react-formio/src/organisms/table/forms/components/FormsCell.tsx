import { CellContext } from "@tanstack/react-table";
import cx from "clsx";
import moment from "moment";

import type { FormType } from "../../../../interfaces/index.js";
import { registerComponent } from "../../../../registries/components.js";
import { iconClass } from "../../../../utils/iconClass";
import { stopPropagationWrapper } from "../../../../utils/stopPropagationWrapper";

export function FormsCell(
  props: CellContext<FormType, any> & {
    i18n: (i18n: string) => string;
  }
) {
  const {
    row: { original: form }
  } = props;

  return (
    <div className={"forms-cell"}>
      <h4 className={"text-formio-primary text-lg flex forms-cell-title items-center"}>
        <i className={cx(iconClass(undefined, "server"), "text-formio-secondary")} />
        <span>{form.title}</span>
      </h4>

      <ul className='reset-list text-formio-gray-500'>
        <li className={"text-sm"}>Name: {form.name || form.machineName}</li>
        <li className='forms-cell-tags flex'>
          <span className='badge bg-light flex forms-cell-badge'>
            <i className={iconClass(undefined, "history")} />
            <span>Updated {moment(form.modified).fromNow()}</span>
          </span>

          {(form.tags || []).map((tag, index) => (
            <button
              key={index}
              className='badge badge-hover bg-formio-secondary flex forms-cell-badge'
              onClick={stopPropagationWrapper(() => {
                // props.setFilter("tags", tag);
                // props.gotoPage(0);
              })}
            >
              <i className={iconClass(undefined, "tags")} />
              <span>{tag}</span>
            </button>
          ))}
        </li>
      </ul>
    </div>
  );
}

registerComponent("FormsCell", FormsCell);
