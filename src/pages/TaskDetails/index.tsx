import React from "react";
import { useParams } from "react-router-dom";
import { useGetTask } from "../../hook/useGetTask";
import TaskCard from "./TaskCard";
import { useGetTasks } from "../../hook/useGetTasks";
import Header from "../../components/Header";
import Loading from "../../components/Loading";

const TaskDetails: React.FC = () => {
  const { id } = useParams();

  const { tasks, isLoading: tasksIsLoading } = useGetTasks();
  const { data: task, isLoading: taskIsLoading } = useGetTask({ taskId: id });

  if (taskIsLoading || tasksIsLoading) {
    return <Loading />;
  }

  return (
    <div className="w-full  h-full flex flex-col items-center p-[20px] pt-[20px] gap-[100px]">
      <Header />
      {task && tasks && tasks.length > 0 ? (
        <TaskCard task={task} tasks={tasks} />
      ) : (
        <h1 className="font-semibold text-4xl">Task is not found</h1>
      )}
    </div>
  );
};

export default TaskDetails;
