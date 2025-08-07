import React from "react";
import { useNavigate } from "react-router-dom";

const Logo: React.FC = () => {
  const navigate = useNavigate();

  const onLogoClick = () => navigate("/");
  return (
    <div className="flex items-center cursor-pointer" onClick={onLogoClick}>
      <img width={50} src="/logo.png" />
      <h1 className="font-bold text-blue-900 text-lg sm:text-xl lg:text-2xl">
        TO-DO LIST
      </h1>
    </div>
  );
};

export default Logo;
