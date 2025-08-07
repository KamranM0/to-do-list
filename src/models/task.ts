export type ITask = {
  id: string;
  title: string;
  isDone: boolean;
  description: string;
  email: string;
  phone: string;
};

export type ITaskResponse = {
  id: string;
  data: ITask[];
};
