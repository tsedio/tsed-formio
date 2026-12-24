import { useMemo } from "react";

import type { FormType, SubmissionType } from "../../../interfaces";
import type { JSONRecord } from "../../../interfaces/JSONRecord";
import { Table, type TableProps } from "../../../molecules/table/Table";
import { mapFormToColumns } from "../../../molecules/table/utils/mapFormToColumns.js";

export type SubmissionsTableProps<Data extends object = JSONRecord> = Omit<TableProps<SubmissionType<Data>>, "columns"> & {
  form?: FormType;
};

export function SubmissionsTable<Data extends object = JSONRecord>({ form, ...props }: SubmissionsTableProps<Data>) {
  // No columns while the form is still loading
  const columns = useMemo(() => (form ? mapFormToColumns({ form }) : []), [form]);

  return <Table {...(props as any)} columns={columns} />;
}
