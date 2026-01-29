import { useDrag, useDrop } from 'react-dnd';
import { useStore } from './store';

export default function Task({ task, index, colId }) {
  const moveTask = useStore((state) => state.moveTask);

  // 1. Setup Dragging
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'TASK',
    item: { id: task.id, index, colId }, // Data sent with the drag
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  // 2. Setup Dropping (for reordering within a list)
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    hover: (draggedItem, monitor) => {
      // If dragging over itself, do nothing
      if (draggedItem.id === task.id) return;

      // If just hovering, we could preview the move here
      // But for simplicity, we only move on DROP in the column component
      // or we can trigger immediate reorders (complex).
      // Let's stick to "Drop on target" for stability first.
    },
    drop: (draggedItem) => {
      if (draggedItem.id !== task.id) {
        moveTask(draggedItem.id, draggedItem.colId, colId, draggedItem.index, index);
        // Important: Update the dragged item's internal index so it knows where it is now
        draggedItem.index = index;
        draggedItem.colId = colId;
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  // Combine drag and drop refs
  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`p-3 rounded shadow-sm border border-blue-200 bg-white cursor-move 
        ${isDragging ? 'opacity-50' : 'opacity-100'}
        ${isOver ? 'ring-2 ring-blue-400' : ''}
      `}
    >
      {task.content}
    </div>
  );
}