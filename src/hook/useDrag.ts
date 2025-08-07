import { useRef, useState } from "react";
import { UseDragProps } from "../models/drag";
export function useDrag<T>({ state }: UseDragProps<T>) {
  const selectedTask = useRef<T | null>(null);
  const [isDraggable, setIsDraggable] = useState<boolean>(false);

  const handleDragStart = (item: T) => {
    selectedTask.current = item;
  };

  const handleDragEnd = () => {
    selectedTask.current = null;
    setIsDraggable(false);
  };
  const onDragButtonHold = () => {
    setIsDraggable(true);
  };
  const handleDrop = (targetItem: T, updateFunction: (state: T[]) => void) => {
    if (!selectedTask.current) return;
    const currentIndex = state.indexOf(selectedTask.current);
    const targetIndex = state.indexOf(targetItem);
    if (currentIndex === targetIndex) {
      return;
    }
    //
    if (currentIndex !== -1 && targetIndex !== -1) {
      const newState = [...state];
      newState.splice(currentIndex, 1);
      newState.splice(targetIndex, 0, selectedTask.current);

      updateFunction(newState);
    }
  };

  // const { handleDragEnd, handleDragStart, handleDrop } = dragActions;

  return {
    handleDragStart,
    handleDragEnd,
    handleDrop,
    isDraggable,
    onDragButtonHold,
  };
}
