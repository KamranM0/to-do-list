import React from "react";
import Modal from "../Modal";
import FormField from "../FormField";
import { useForm } from "react-hook-form";
import { ITask } from "../../models/task";
import { TaskModalProps } from "../../models/modal";
import { fieldOptions, formRules } from "./consts";
import { InputModes, ModalModes } from "../../models/enums";

const TaskModal: React.FC<TaskModalProps> = ({
  selectedTask,
  actionFn,
  handleModalClose,
}) => {
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit,
  } = useForm<ITask>({
    defaultValues: selectedTask ?? defaultValues,
    mode: "onBlur",
  });

  const mode = selectedTask ? ModalModes.EDIT : ModalModes.ADD;

  return (
    <Modal
      onSubmit={handleSubmit(() => actionFn(getValues()))}
      onClose={handleModalClose}
      title={mode === ModalModes.EDIT ? "Edit task" : "Add task"}
      content={
        <form className="flex flex-col w-full">
          <FormField
            register={register}
            errors={errors}
            rules={formRules.title}
            {...fieldOptions.title}
          />
          <FormField
            rules={formRules.email}
            errors={errors}
            register={register}
            {...fieldOptions.email}
          />
          <FormField
            register={register}
            rules={formRules.phone}
            errors={errors}
            {...fieldOptions.phone}
          />
          <FormField
            rules={formRules.description}
            register={register}
            errors={errors}
            type={InputModes.TEXTAREA}
            {...fieldOptions.description}
          />
        </form>
      }
    />
  );
};

export default TaskModal;

const defaultValues: ITask = {
  id: "",
  title: "",
  isDone: false,
  description: "",
  email: "",
  phone: "",
};
