import React, { MouseEvent, useState } from "react";
import type { ITask } from "../../../models/task";
import Dropdown from "../../Dropdown";
import { BsThreeDots } from "react-icons/bs";
import DropdownButton from "../../Dropdown/DropdownButton";
import { GrDrag } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import Button from "../../Button";
import { Actions } from "../../../models/enums";

type TaskListItemProps = {
  tasks: ITask[];
  task: ITask;

  handleDragStart: (task: ITask) => void;
  handleDragEnd: () => void;
  handleDrop: (task: ITask) => void;

  onTaskUpdate: (item: ITask) => void;
  updateTasks: (state: ITask[]) => void;
  handleAddTaskToLog: (task: ITask, action: Actions) => void;
};

const TaskListItem: React.FC<TaskListItemProps> = ({
  tasks,
  task,
  handleDragStart,
  handleDragEnd,
  handleDrop,

  onTaskUpdate,
  updateTasks,
  handleAddTaskToLog,
}) => {
  const navigate = useNavigate();
  const [isDraggable, setIsDraggable] = useState<boolean>(false);

  const onDragButtonHold = (e: MouseEvent) => {
    e.stopPropagation();
    setIsDraggable(true);
  };
  const onDragButtonStop = () => {
    setIsDraggable(false);
  };

  const onToggleTask = async (e: React.MouseEvent) => {
    e.stopPropagation();

    const newTasks = tasks.map((iteratedTask) => {
      if (task.id === iteratedTask.id) {
        return { ...task, isDone: !task.isDone };
      }
      return iteratedTask;
    });
    await updateTasks(newTasks);
  };

  const onDeleteTask = async (e: React.MouseEvent) => {
    const newTasks = tasks.filter(
      (iteratedTask: ITask) => iteratedTask.id !== task.id
    );
    e.stopPropagation();
    await updateTasks(newTasks);
    handleAddTaskToLog(task, Actions.DELETE);
  };

  const onEditTask = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTaskUpdate(task);
  };

  const onViewTask = () => {
    navigate(`/${task.id}`);
  };

  return (
    <>
      <li
        className={`${
          task.isDone ? "bg-blue-800 text-white" : "bg-blue-300 "
        } flex w-full mb-2  h-[50px] rounded-md cursor-pointer`}
        draggable={isDraggable}
        onClick={onViewTask}
        onDragStart={() => {
          handleDragStart(task);
        }}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDrop={() => handleDrop(task)}
        onDragEnd={handleDragEnd}
      >
        <div
          className="w-[30px] h-full flex items-center justify-center cursor-grab"
          onMouseDown={onDragButtonHold}
          onMouseUp={onDragButtonStop}
        >
          <GrDrag />
        </div>

        <div className="w-[100px]  h-full flex items-center justify-center font-semibold  ">
          {task.id}
        </div>

        <div className="flex-auto flex items-center ">{task.title}</div>

        <div className="flex gap-2 items-center mr-5">
          <Button
            type="primary"
            className={`${
              !task.isDone
                ? "bg-blue-600 text-blue-50"
                : "bg-blue-50 text-blue-950"
            } `}
            onClick={onToggleTask}
          >
            {task.isDone ? "Done" : "Do"}
          </Button>

          <Dropdown title={<BsThreeDots className="cursor-context-menu" />}>
            <DropdownButton title="Edit" onClick={onEditTask}></DropdownButton>
            <DropdownButton
              title="Delete"
              onClick={onDeleteTask}
            ></DropdownButton>
          </Dropdown>
        </div>
      </li>
    </>
  );
};

export default TaskListItem;
