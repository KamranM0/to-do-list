import React, { memo } from "react";

type SearchFieldProps = {
  searchInput: string;
  onSearchInputChange: (e: any) => void;
};

const SearchField: React.FC<SearchFieldProps> = ({
  searchInput,
  onSearchInputChange,
}) => {
  return (
    <div className="flex items-center justify-center flex-1">
      <input
        className="bg-white border-1 rounded-lg border-gray-500 w-[90%] lg:w-[600px] p-1"
        value={searchInput}
        placeholder="Search..."
        onChange={onSearchInputChange}
      ></input>
    </div>
  );
};

export default memo(SearchField);
