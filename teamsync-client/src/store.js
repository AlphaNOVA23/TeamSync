import { create } from 'zustand';

// Initial Data to start with
const initialTasks = {
    'task-1': { id: 'task-1', content: 'Configure Docker' },
    'task-2': { id: 'task-2', content: 'Install Tailwind' },
    'task-3': { id: 'task-3', content: 'Build Zustand Store' },
    'task-4': { id: 'task-4', content: 'Drink Coffee' },
    };

const initialColumns = {
    'col-1': {
        id: 'col-1',
        title: 'To Do',
        taskIds: ['task-1', 'task-2', 'task-3', 'task-4'],
    },
    'col-2': {
        id: 'col-2',
        title: 'In Progress',
        taskIds: [],
    },
    'col-3': {
        id: 'col-3',
        title: 'Done',
        taskIds: [],
    },
    };

const columnOrder = ['col-1', 'col-2', 'col-3'];

export const useStore = create((set) => ({
    tasks: initialTasks,
    columns: initialColumns,
    columnOrder: columnOrder,

  // Action: Move a Task from one column to another
    moveTask: (taskId, sourceColId, destColId, sourceIndex, destIndex) =>
    set((state) => {
      // 1. Create copies of the source and destination columns
        const sourceCol = state.columns[sourceColId];
        const destCol = state.columns[destColId];

      // 2. Make a new array for the source taskIds
        const newSourceTaskIds = Array.from(sourceCol.taskIds);

      // 3. Remove the task from the source array
        newSourceTaskIds.splice(sourceIndex, 1);

      // 4. Handle logic if moving inside same column vs different column
        if (sourceColId === destColId) {
        // Same column: Insert at new position
        newSourceTaskIds.splice(destIndex, 0, taskId);
        
        const newCol = { ...sourceCol, taskIds: newSourceTaskIds };
        
        return {
            columns: {
            ...state.columns,
            [newCol.id]: newCol,
            },
        };
        } else {
        // Different column: Add to destination array
        const newDestTaskIds = Array.from(destCol.taskIds);
        newDestTaskIds.splice(destIndex, 0, taskId);

        const newSourceCol = { ...sourceCol, taskIds: newSourceTaskIds };
        const newDestCol = { ...destCol, taskIds: newDestTaskIds };

        return {
            columns: {
            ...state.columns,
            [newSourceCol.id]: newSourceCol,
            [newDestCol.id]: newDestCol,
            },
        };
        }
    }),
}));