import React from "react";

const TableRow: React.FC = () => {
  return (
    <tr key={rowIndex}>
      {columns.map((col) => {
        const cellValue = item[col.key];
        return (
          <td
            key={col.key as string}
            className={`text-center border-[1px] border-blue-200 pl-1 pr-1 pt-2 pb-2 ${col.getCellClass(
              cellValue
            )}`}
          >
            {col.renderCell(cellValue)}
          </td>
        );
      })}
    </tr>
  );
};

export default TableRow;
