import { Column } from "../../../models/columns";
import { RowData, TableHeaderProps } from "../../../models/table";

function TableHeader<T extends RowData>({ columns }: TableHeaderProps<T>) {
  return (
    <thead className="">
      <tr>
        {columns.map((headerItem: Column<T>) => (
          <th
            key={headerItem.key as string}
            className={`border-[1px] bg-blue-800 text-blue-50 pl-1 pr-1 pt-2 pb-2`}
          >
            {headerItem.label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export default TableHeader;
