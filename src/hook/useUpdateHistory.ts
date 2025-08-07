import axios from "axios";
import { BASE_URL } from "../consts";
import { useGetHistory } from "./useGetHistory";
import { IHistory } from "../models/history";
import { ITask } from "../models/task";
import { generateId } from "../helpers/utils";
import { Actions } from "../models/enums";

export const useUpdateHistory = () => {
  const { history, mutate } = useGetHistory();

  const updateHistory = async (history: IHistory) => {
    try {
      const body = { id: "1", data: history };
      await axios.put(`${BASE_URL}/history/1`, body);
      await mutate();
    } catch (err) {
      console.error(err as Error);
    }
  };

  const handleAddTaskToLog = async (task: ITask, action: Actions) => {
    const id = generateId();
    const date = new Date().toISOString();
    const newHistoryItem = { id, taskTitle: task.title, action, doneAt: date };
    const newHistory = [newHistoryItem, ...(history as IHistory)];
    await updateHistory(newHistory);
  };

  return { updateHistory, handleAddTaskToLog };
};
