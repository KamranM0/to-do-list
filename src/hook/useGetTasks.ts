import { ITaskResponse } from "../models/task";
import { BASE_URL } from "../consts";
import useSWR from "swr";
import { fetcher } from "./../consts";

export const useGetTasks = () => {
  const { data, isLoading, error, mutate } = useSWR<ITaskResponse, Error>(
    `${BASE_URL}/api/1`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
      refreshInterval: 0,
    }
  );

  return { tasks: data?.data ?? [], isLoading, error, mutate };
};
