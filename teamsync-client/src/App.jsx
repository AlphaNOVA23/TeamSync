import { useStore } from './store';
import Column from './Column';

function App() {
  const { tasks, columns, columnOrder } = useStore();

  return (
    <div className="min-h-screen p-8 flex gap-8 overflow-x-auto bg-gray-100 items-start">
      <h1 className="fixed top-4 left-8 font-bold text-xl text-gray-800">TeamSync Board</h1>
      
      <div className="flex gap-4 mt-12">
        {columnOrder.map((colId) => {
          const column = columns[colId];
          const colTasks = column.taskIds.map((taskId) => tasks[taskId]);

          return (
            <Column key={column.id} column={column} tasks={colTasks} />
          );
        })}
      </div>
    </div>
  );
}

export default App;