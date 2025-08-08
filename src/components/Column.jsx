import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';

const Column = ({ column, tasks, onNewTaskClick, onTaskClick }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'column', column }
  });

  const columnStyle = {
    transition: 'background-color 0.2s ease',
    backgroundColor: isOver ? '#e0e7ff' : '#f3f4f6',
  };

  return (
    <div className="bg-gray-100 rounded-lg p-3 w-80 flex flex-col flex-shrink-0 h-full">
      <h2 className="text-lg font-bold text-gray-700 mb-4 px-1">{column.title} <span className="text-sm font-normal text-gray-500">{tasks.length}</span></h2>
      <div ref={setNodeRef} style={columnStyle} className="flex-grow rounded-md p-2 min-h-[200px] overflow-y-auto custom-scrollbar">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onTaskClick={onTaskClick} />
        ))}
      </div>
      <button onClick={() => onNewTaskClick(column.id)} className="mt-4 w-full text-blue-600 hover:bg-blue-100 font-medium py-2 px-3 rounded-md transition-colors flex items-center justify-center gap-2">
        Añadir tarea
      </button>
    </div>
  );
};

export default Column;
