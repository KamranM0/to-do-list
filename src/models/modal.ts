import { ITaskForm } from "./form";
import { ITask } from "./task";

export type ModalContentProps = {
  children: React.ReactNode;
};

export type ModalHeaderProps = {
  title: string;
  onClose: () => void;
};

export type ModalFooterProps = {
  onSubmit: () => void;
};

export type ModalProps = {
  title: string;
  content: React.ReactNode;
  onClose: () => void;
  onSubmit: () => void;
};


export type TaskModalProps = {
  selectedTask?: null | ITask;
  actionFn: (values: ITaskForm) => void;
  handleModalClose: () => void;
};
