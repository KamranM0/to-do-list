import React from "react";
import { TableFooterProps } from "../../../models/table";

const TableFooter: React.FC<TableFooterProps> = ({ colLength, children }) => {
  return (
    <tfoot>
      <tr>
        <td colSpan={colLength}>{children} </td>
      </tr>
    </tfoot>
  );
};

export default TableFooter;
