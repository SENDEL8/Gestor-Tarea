// Asegúrate de que este código esté en el archivo: src/components/KanbanBoard.jsx
import React, { useMemo } from 'react';
import { DndContext } from '@dnd-kit/core';
import Column from './Column';

const KanbanBoard = ({ project, tasks, onTaskMove, onNewTaskClick, onTaskClick }) => {
  // --- CORRECCIÓN ---
  // Se añade esta "guarda" para evitar errores si el proyecto aún no se ha cargado.
  console.log(project)
  // Si no hay proyecto, el componente no renderiza nada.
  if (!project || !project.id || !project.columns) {
  return null;
}

  const projectTasks = useMemo(() => Object.values(tasks).filter(t => t.projectId === project.id), [tasks, project.id]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const columnId = over.id;
    const task = tasks[taskId];

    if (task && task.columnId !== columnId) {
      onTaskMove(taskId, columnId);
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-4 h-full custom-scrollbar">
        {project.columns.map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={projectTasks.filter(task => task.columnId === column.id)}
            onNewTaskClick={onNewTaskClick}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
