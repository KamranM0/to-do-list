import axios from "axios";

export const BASE_URL = "http://localhost:9999";

export const SWR_CONFIG = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  shouldRetryOnError: false,
};

export const fetcher = (url: string) => axios.get(url).then((res) => res.data);
