import React from "react";

type DropdownButtonProps = {
  onClick: (e: React.MouseEvent) => void;
  title: string;
};

const DropdownButton: React.FC<DropdownButtonProps> = ({ onClick, title }) => {
  return (
    <div className="hover:bg-blue-300 cursor-pointer" onClick={onClick}>
      {title}
    </div>
  );
};

export default DropdownButton;
