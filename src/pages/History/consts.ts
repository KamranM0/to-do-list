import { formatPrettyDate } from "../../helpers/utils";
import {
  ActionColumn,
  Column,
  RenderSpecificColumn,
} from "../../models/columns";
import { IHistoryItem } from "../../models/history";

export const historyColumns = [
  new Column<IHistoryItem>("id", "ID"),
  new Column<IHistoryItem>("taskTitle", "Task Title"),
  new ActionColumn<IHistoryItem>("action", "Action"),
  new RenderSpecificColumn("doneAt", "Date", (val) => formatPrettyDate(val)),
];
