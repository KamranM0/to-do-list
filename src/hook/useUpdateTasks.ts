import { ITask } from "../models/task";
import axios from "axios";
import { BASE_URL } from "../consts";
import { useGetTasks } from "./useGetTasks";

export const useUpdateTasks = () => {
  const { mutate } = useGetTasks();

  const updateTasks = async (tasks: ITask[]) => {
    try {
      const body = { id: "1", data: tasks };
      await axios.put(`${BASE_URL}/api/1`, body);
      await mutate();
    } catch (err) {
      console.error(err as Error);
    }
  };

  return { updateTasks };
};
