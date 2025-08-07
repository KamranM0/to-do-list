import React from "react";
import { ModalFooterProps } from "../../../models/modal";
import Button from "../../Button";

const ModalFooter: React.FC<ModalFooterProps> = ({ onSubmit }) => {
  return (
    <div className="min-h-[30px] flex items-center justify-end">
      <Button onClick={onSubmit} type="primary">
        Apply
      </Button>
    </div>
  );
};

export default ModalFooter;
