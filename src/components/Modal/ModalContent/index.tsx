import React from "react";
import { ModalContentProps } from "../../../models/modal";

const ModalContent: React.FC<ModalContentProps> = ({ children }) => {
  return (
    <div className="flex gap-1 justify-between items-center">{children}</div>
  );
};

export default ModalContent;
