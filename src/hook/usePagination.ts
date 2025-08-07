import { useState } from "react";
import { getPageArray, getRenderPageList } from "../helpers/utils";
import { PaginationHookProps } from "../models/pagination";

export const usePagination = ({
  dataArrayLength,
  defaultListSize = "10",
}: PaginationHookProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [listSize, setListSize] = useState(defaultListSize);

  const numberOfPages = Math.ceil(dataArrayLength / Number(listSize));
  const pageList = getPageArray(currentPage, numberOfPages);
  console.log("pageList", listSize);

  const renderPageList = getRenderPageList(pageList);

  const onListSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setListSize(e.target.value);
    setCurrentPage(1);
  };
  const onRightArrow = () => {
    if (currentPage !== numberOfPages) setCurrentPage(currentPage + 1);
  };

  const onLeftArrow = () => {
    if (currentPage !== 1) setCurrentPage(currentPage - 1);
  };

  const onPageClick = (element: number) => {
    setCurrentPage(element);
  };

  return {
    currentPage,
    listSize,
    renderPageList,
    onListSizeChange,
    onRightArrow,
    onLeftArrow,
    onPageClick,
  };
};
