import { TableProps } from "../../../models/table";
import TableRow from "../TableRow";

function TableBody<T extends Record<string, any>>({
  data,
  columns,
}: TableProps<T>) {
  return (
    <>
      <tbody>
        {data?.map((item: T, rowIndex: number) => (
          <TableRow />
        ))}
      </tbody>
    </>
  );
}

export default TableBody;
