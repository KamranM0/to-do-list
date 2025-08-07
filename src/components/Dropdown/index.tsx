import React, { useState } from "react";

type DropdownProps = {
  title: React.ReactNode;
  children: React.ReactNode;
};

const Dropdown: React.FC<DropdownProps> = ({ title, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  const onMouseEnter = () => setIsHovered(true);

  const onMouseLeave = () => setIsHovered(false);
  return (
    <div
      className="relative inline-block"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button className="">{title}</button>

      {isHovered && (
        <div>
          <div className="absolute left-[-20px] bg-blue-100 min-w-[50px] z-1 text-blue-950 p-2">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
