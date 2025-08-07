import React from "react";
import { ITask } from "../../../models/task";
import { useNavigate } from "react-router-dom";
import { useUpdateTasks } from "../../../hook/useUpdateTasks";
import { useModal } from "../../../hook/useModal";
import Button from "../../../components/Button";
import BackButton from "../../../components/BackButton";
import TaskModal from "../../../components/TaskModal";
import { ITaskForm } from "../../../models/form";
import Loading from "../../../components/Loading";
import { useUpdateHistory } from "../../../hook/useUpdateHistory";
import { Actions } from "../../../models/enums";

type TaskCardProps = { task: ITask; tasks: ITask[] };

const TaskCard: React.FC<TaskCardProps> = ({ task, tasks }) => {
  const { handleAddTaskToLog } = useUpdateHistory();
  const { updateTasks } = useUpdateTasks();

  const { isModalOpen, handleModalOpen, handleModalClose } = useModal();
  const navigate = useNavigate();

  const onDelete = async () => {
    const taskId: string = task.id;
    const newTasks = tasks.filter(
      (iteratedTask: ITask) => taskId !== iteratedTask.id
    );
    await updateTasks(newTasks);
    handleAddTaskToLog(task, Actions.DELETE);
    navigate("/");
  };

  const handleEditSubmit = async (values: ITaskForm) => {
    const { title, description, phone, email } = values;

    const newTasks = [...tasks];
    const newTask = newTasks.find((foundTask) => task?.id === foundTask.id);

    if (newTask) {
      newTask.title = title;
      newTask.description = description;
      newTask.phone = phone;
      newTask.email = email;
      await updateTasks(newTasks);
      handleAddTaskToLog(newTask, Actions.EDIT);
    }

    handleModalClose();
  };
  const isLoading = false;
  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="xl:w-[400px] w-[90%] md:w-[350px] min-h-[400px] bg-white border-1 border-blue-600 rounded-lg flex flex-col p-[20px] justify-between ">
      <div className=" flex justify-between flex-col gap-2 relative ">
        <BackButton />
        <h1 className="font-bold text-3xl ">{task.id}</h1>
        <h1 className="font-semibold text-3xl">{task.title}</h1>
        <div className="flex justify-between">
          <p className="text-gray-500">{task.email}</p>
          <p className="text-gray-500">{task.phone}</p>
        </div>
        <div>
          <h1 className="font-semibold mt-5">Description</h1>
        </div>
        <p>{task.description}</p>
      </div>
      <div className="flex justify-end gap-2">
        <Button disabled={isLoading} type="delete" onClick={onDelete}>
          Delete
        </Button>
        <Button disabled={isLoading} type="primary" onClick={handleModalOpen}>
          Edit
        </Button>
      </div>
      {isModalOpen && (
        <TaskModal
          selectedTask={task}
          actionFn={handleEditSubmit}
          handleModalClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default TaskCard;
