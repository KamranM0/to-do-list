import React from "react";
import ModalHeader from "./ModalHeader";
import ModalContent from "./ModalContent";
import ModalFooter from "./ModalFooter";
import { ModalProps } from "../../models/modal";

const Modal: React.FC<ModalProps> = ({ title, content, onClose, onSubmit }) => {
  return (
    <div className="fixed z-1 md:flex justify-center md:items-center left-0 top-0 w-full h-full overflow-auto bg-[#00000050]">
      <div className="rounded-md m-auto mt-20 md:m-0 bg-[#fefefe] p-[15px] border-[1px] border-[#888] w-[80%] lg:w-[30%] flex flex-col gap-2">
        <ModalHeader title={title} onClose={onClose} />
        <ModalContent>{content}</ModalContent>
        <ModalFooter onSubmit={onSubmit} />
      </div>
    </div>
  );
};

export default Modal;
