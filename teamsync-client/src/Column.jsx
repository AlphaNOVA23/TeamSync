import { useDrop } from 'react-dnd';
import Task from './Task';
import { useStore } from './store';

export default function Column({ column, tasks }) {
  const moveTask = useStore((state) => state.moveTask);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'TASK',
    drop: (draggedItem, monitor) => {
      // If we dropped ON the column (not on a specific task), move to the end
      if (!monitor.didDrop()) {
        moveTask(draggedItem.id, draggedItem.colId, column.id, draggedItem.index, tasks.length);
        draggedItem.colId = column.id;
        draggedItem.index = tasks.length;
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`w-80 rounded-lg shadow-md p-4 flex flex-col transition-colors
        ${isOver ? 'bg-gray-200' : 'bg-white'}
      `}
    >
      <h2 className="font-bold text-lg mb-4 text-gray-700 flex justify-between">
        {column.title}
        <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </h2>

      <div className="flex-1 flex flex-col gap-2 min-h-[100px]">
        {tasks.map((task, index) => (
          <Task key={task.id} task={task} index={index} colId={column.id} />
        ))}
      </div>
    </div>
  );
}