import React from "react";
import { BiSolidLeftArrow, BiSolidRightArrow } from "react-icons/bi";
import { PaginationProps } from "../../models/pagination";

const Pagination: React.FC<PaginationProps> = ({
  listSize,
  onListSizeChange,
  onLeftArrow,
  renderPageList,
  currentPage,
  onPageClick,
  onRightArrow,
}) => {
  return (
    <div className="h-[50px] w-full flex justify-between">
      <select
        className="border-1 border-blue-300 w-[100px]"
        value={listSize}
        onChange={onListSizeChange}
      >
        <option value="1">1</option>
        <option value="5">5</option>
        <option value="10">10</option>
      </select>

      <div className="flex gap-4 items-center">
        <BiSolidLeftArrow
          className="fill-blue-800 cursor-pointer transition-all duration-200 hover:fill-blue-500"
          onClick={onLeftArrow}
        />
        <div className=" flex items-center justify-center gap-2">
          {renderPageList.map((element) => {
            if (typeof element === "string") {
              return element;
            }
            return (
              <a
                className={`${
                  element === currentPage && " bg-blue-900 text-white "
                } hover:bg-blue-300 p-1 rounded-lg cursor-pointer transition-all duration-200`}
                onClick={() => onPageClick(element)}
              >
                {element}
              </a>
            );
          })}
        </div>
        <BiSolidRightArrow
          className="fill-blue-800 transition-all duration-200 cursor-pointer hover:fill-blue-500"
          onClick={onRightArrow}
        />
      </div>
    </div>
  );
};

export default Pagination;
