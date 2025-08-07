import { ITask } from "../models/task";
import { useGetTasks } from "./useGetTasks";

export const useGetTask = ({ taskId }: { taskId: string | undefined }) => {
  const { tasks, isLoading } = useGetTasks();

  let foundTask: ITask | undefined;

  if (tasks.length !== 0 && taskId) {
    foundTask = tasks.find((task) => task.id === taskId) as ITask;
  }

  return { data: foundTask, isLoading };
};
