import { BASE_URL } from "../consts";
import useSWR from "swr";
import { fetcher } from "./../consts";
import { IHistoryResponse } from "../models/history";

export const useGetHistory = () => {
  const { data, isLoading, error, mutate } = useSWR<IHistoryResponse, Error>(
    `${BASE_URL}/history/1`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
      refreshInterval: 0,
    }
  );

  return { history: data?.data ?? [], isLoading, error, mutate };
};
