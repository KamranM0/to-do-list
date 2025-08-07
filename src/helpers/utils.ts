import { ITask } from "../models/task";

export const generateId = () => {
  return Math.floor(10000 + Math.random() * 90000).toString();
};

export const searchTaskByQuery = (tasks: ITask[], query: string) => {
  const regex = new RegExp(query, "i");
  return tasks.filter((task: ITask) => regex.test(task.title));
};

export function formatPrettyDate(date: string | Date): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function getPageArray(
  currentPage: number,
  numberOfPages: number,
  showPage = 3
): number[] {
  return [
    ...Array.from(
      {
        length:
          currentPage > showPage
            ? showPage
            : showPage >= numberOfPages
            ? 0
            : currentPage - 1,
      },
      (_, i) => i + 1
    ),
    ...Array.from(
      {
        length:
          currentPage >= numberOfPages - 2 * showPage + 2
            ? numberOfPages - currentPage - showPage + 1
            : showPage,
      },
      (_, i) => currentPage + i
    ),
    ...Array.from(
      { length: showPage > numberOfPages ? numberOfPages : showPage },
      (_, i) => numberOfPages - i
    ).reverse(),
  ];
}

export function getRenderPageList(pageList: number[]): Array<string | number> {
  let array = [];
  for (let index = 0; index < pageList.length - 1; index++) {
    const element = pageList[index];
    array.push(element);
    if (pageList[index + 1] - element > 1) {
      array.push("...");
    }
  }
  array.push(pageList[pageList.length - 1]);

  return array;
}
