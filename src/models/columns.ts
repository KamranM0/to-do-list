import { ReactNode } from "react";
import { RowData } from "./table";
import { formatPrettyDate } from "../helpers/utils";
import { Actions } from "./enums";

export class Column<T extends RowData> {
  key: keyof T;
  label: string;

  constructor(key: keyof T, label: string) {
    this.key = key;
    this.label = label;
  }

  getCellClass = (val: T[keyof T]) => {
    return "";
  };

  renderCell = (val: T[keyof T]): ReactNode => val;
}

export class ActionColumn<T extends RowData> extends Column<T> {
  getCellClass = (val: T[keyof T]) => {
    if (val === Actions.ADD) return "bg-green-300";
    if (val === Actions.EDIT) return "bg-yellow-300";
    if (val === Actions.DELETE) return "bg-red-300";
    return "";
  };
}

export class DateColumn<T extends RowData> extends Column<T> {
  renderCell = (val: T[keyof T]): ReactNode => {
    return formatPrettyDate(new Date(val));
  };
}

type RenderType = (value: string) => ReactNode;

export class RenderSpecificColumn<T extends RowData> extends Column<T> {
  private renderCallback: RenderType;

  constructor(key: keyof T, label: string, renderCallback: RenderType) {
    super(key, label);
    this.renderCallback = renderCallback;
  }

  renderCell = (val: T[keyof T]): ReactNode => this.renderCallback(val);
}
