import React from "react";
import { GrClose } from "react-icons/gr";
import { ModalHeaderProps } from "../../../models/modal";
import Button from "../../Button";

const ModalHeader: React.FC<ModalHeaderProps> = ({ title, onClose }) => {
  return (
    <div className="h-[50px] flex items-center justify-between">
      <h1 className="text-xl font-semibold">{title}</h1>
      <Button type="secondary" onClick={onClose}>
        <GrClose />
      </Button>
    </div>
  );
};

export default ModalHeader;
