import { ChangeEvent } from "react";

export type PaginationProps = {
  listSize: string;
  onListSizeChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  onLeftArrow: () => void;
  renderPageList: Array<string | number>;
  currentPage: number;
  onPageClick: (element: number) => void;
  onRightArrow: () => void;
};

export type PaginationHookProps = {
  dataArrayLength: number;
  defaultListSize?: string;
};
