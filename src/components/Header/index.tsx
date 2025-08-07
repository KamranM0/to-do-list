import React, { memo } from "react";
import Logo from "../Logo";
import Button from "../Button";

type HeaderProps = { children?: React.ReactNode };

const Header: React.FC<HeaderProps> = ({ children }) => {
  return (
    <header className="flex relative justify-between w-full items-center lg:pl-10 lg:pr-10 font-montserrat">
      <Logo />
      {children}
    </header>
  );
};

export default memo(Header);
