import { Column } from "./columns";

export type RowData = Record<string, any>;

export type TableProps<T extends RowData> = { columns: Column<T>[]; data: T[] };

export type TableHeaderProps<T extends RowData> = { columns: Column<T>[] };

export type TableFooterProps = { colLength: number; children: React.ReactNode };
