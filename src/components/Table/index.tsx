import { TableProps } from "../../models/table";
import TableHeader from "./TableHeader";
import TableBody from "./TableBody";
import TableFooter from "./TableFooter";
import Pagination from "../Pagination";
import { usePagination } from "../../hook/usePagination";

function Table<T extends Record<string, any>>({
  data,
  columns,
}: TableProps<T>) {
  const {
    currentPage,
    renderPageList,
    onListSizeChange,
    onRightArrow,
    onLeftArrow,
    onPageClick,
    listSize,
  } = usePagination({ dataArrayLength: data.length });
  const shownData = data.slice(
    (currentPage - 1) * Number(listSize),
    currentPage * Number(listSize)
  );
  return (
    <div className="h-[100vh] border-collapse overflow-y-auto w-[90%] border-[1px] border-blue-300">
      <table className=" border-collapse w-full text-lg ">
        <TableHeader<T> columns={columns} />
        <TableBody<T> data={shownData} columns={columns} />
        <TableFooter colLength={columns.length}>
          {data.length > 0 && (
            <Pagination
              listSize={listSize}
              onListSizeChange={onListSizeChange}
              onLeftArrow={onLeftArrow}
              renderPageList={renderPageList}
              currentPage={currentPage}
              onPageClick={onPageClick}
              onRightArrow={onRightArrow}
            />
          )}
        </TableFooter>
      </table>
    </div>
  );
}

export default Table;
