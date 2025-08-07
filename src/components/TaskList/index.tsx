import React, { useState } from "react";
import TaskListItem from "./TaskListItem";
import { ITask } from "../../models/task";
import { generateId, searchTaskByQuery } from "../../helpers/utils";
import { useDrag } from "../../hook/useDrag";
import { ITaskForm } from "../../models/form";
import TaskModal from "../TaskModal";
import { useGetTasks } from "../../hook/useGetTasks";
import Loading from "../Loading";
import { useUpdateTasks } from "../../hook/useUpdateTasks";
import { useUpdateHistory } from "../../hook/useUpdateHistory";
import { Actions } from "../../models/enums";

type TaskListProps = {
  searchInput: string;
  modalProps: Record<string, any>;
};

const TaskList: React.FC<TaskListProps> = ({ searchInput, modalProps }) => {
  //
  const [selectedItem, setSelectedItem] = useState<null | ITask>(null);
  //
  const { tasks, isLoading } = useGetTasks();
  const { updateTasks } = useUpdateTasks();
  const { handleAddTaskToLog } = useUpdateHistory();

  const { handleDragStart, handleDragEnd, handleDrop } = useDrag<ITask>({
    state: tasks,
  });

  const { isModalOpen, handleModalClose, handleModalOpen } = modalProps;

  const filteredTasks: ITask[] = searchTaskByQuery(tasks, searchInput);

  const onTaskUpdate = (task: ITask) => {
    setSelectedItem(task);
    handleModalOpen();
  };

  const handleEditSubmit = (values: ITaskForm) => {
    const { title, description, phone, email } = values;

    const newTasks = [...tasks];
    const newTask = newTasks.find(
      (foundTask) => selectedItem?.id === foundTask.id
    );

    if (newTask) {
      newTask.title = title;
      newTask.description = description;
      newTask.phone = phone;
      newTask.email = email;
      updateTasks(newTasks);
      handleAddTaskToLog(newTask, Actions.EDIT);
    }

    handleModalClose();
  };

  const handleAddSubmit = async (values: ITaskForm) => {
    const newTask = {
      ...values,
      isDone: false,
      id: generateId(),
    };
    console.log("newTask:", newTask);

    const newTasks = [...(tasks as ITask[]), newTask];
    updateTasks(newTasks);
    handleAddTaskToLog(newTask, Actions.ADD);
    handleModalClose();
  };

  const modalActionFn = selectedItem ? handleEditSubmit : handleAddSubmit;

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <ul className="h-[100%] bg-blue-100 rounded-md overflow-y-auto w-full p-2">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskListItem
              handleDragStart={handleDragStart}
              handleDragEnd={handleDragEnd}
              handleDrop={(item) => {
                handleDrop(item, updateTasks);
              }}
              key={task.id}
              task={task}
              tasks={tasks}
              onTaskUpdate={onTaskUpdate}
              updateTasks={updateTasks}
              handleAddTaskToLog={handleAddTaskToLog}
            />
          ))
        ) : (
          <p>No matching result found</p>
        )}
      </ul>
      {isModalOpen && (
        <TaskModal
          selectedTask={selectedItem}
          actionFn={modalActionFn}
          handleModalClose={handleModalClose}
        />
      )}
    </>
  );
};

export default TaskList;
