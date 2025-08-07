import React, { useMemo } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { initialUsers } from '../data/initialData';

// Iconos SVG en línea
const UsersIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);
const GripVerticalIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="19" r="1"></circle>
    <circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="19" r="1"></circle>
  </svg>
);

const TaskCard = ({ task, onTaskClick }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useDraggable({
    id: task.id,
    data: { type: 'task', task },
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 'auto',
  };

  const assignees = useMemo(() => initialUsers.filter(u => task.assignees.includes(u.id)), [task.assignees]);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white p-3 rounded-lg shadow-sm mb-3 border border-gray-200 hover:shadow-md hover:border-blue-400 transition-all duration-200"
      onClick={() => onTaskClick(task)}
    >
      <div className="flex justify-between items-start">
        <p className="font-medium text-gray-800 break-words pr-2">{task.title}</p>
        <div {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 p-1">
          <GripVerticalIcon />
        </div>
      </div>
      {assignees.length > 0 && (
        <div className="mt-2 flex items-center gap-2">
          <UsersIcon className="text-gray-500" />
          <div className="flex -space-x-2">
            {assignees.map(user => (
              <div key={user.id} title={user.name} className="w-6 h-6 rounded-full bg-purple-200 text-purple-700 text-xs font-bold flex items-center justify-center border-2 border-white">
                {user.name.charAt(0)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
