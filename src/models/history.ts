export type IHistory = IHistoryItem[];

export type IHistoryItem = {
  id: string;
  action: "delete" | "add" | "edit";
  doneAt: string;
  taskTitle: string;
};

export type IHistoryResponse = {
  id: string;
  data: IHistory;
};
